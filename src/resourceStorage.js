import { getSupabase } from './supabase';

const DB_NAME = 'unishare-academic-repository';
const STORE_NAME = 'resources';
const TABLE_NAME = 'resources';
const BUCKET_NAME = 'resources';

function openLegacyDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function loadLegacyStoredResources() {
  const db = await openLegacyDatabase();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, 'readonly');
    const request = transaction.objectStore(STORE_NAME).getAll();
    request.onsuccess = () => resolve(request.result || []);
    request.onerror = () => reject(request.error);
  });
}

async function getAuthenticatedSupabase() {
  const supabase = getSupabase();
  const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
  if (sessionError) throw sessionError;
  if (sessionData.session) return { supabase, userId: sessionData.session.user.id };

  const { data, error } = await supabase.auth.signInAnonymously();
  if (error) {
    throw new Error(`Could not sign in to Supabase anonymously. Enable anonymous sign-in in Supabase Auth: ${error.message}`);
  }
  if (!data.user) throw new Error('Supabase anonymous sign-in returned no user.');
  return { supabase, userId: data.user.id };
}

function serializableResource(resource) {
  const data = { ...resource };
  delete data.uploadedFile;
  delete data.cloudStored;
  return data;
}

function mapCloudResource(row) {
  return {
    ...row.data,
    id: row.id,
    cloudStored: true,
    uploadedFile: null
  };
}

async function fetchCloudResources(supabase, onResources, onError) {
  const { data, error } = await supabase.from(TABLE_NAME).select('id,data');
  if (error) {
    onError(error);
    return;
  }
  onResources(data.map(mapCloudResource));
}

export async function createStoredResource(resource) {
  const { supabase, userId } = await getAuthenticatedSupabase();
  const id = resource.id || `res-${crypto.randomUUID()}`;
  let storagePath = resource.storagePath || null;
  let fileUrl = resource.fileUrl || null;
  const hasUploadedFile = resource.uploadedFile instanceof Blob;

  try {
    if (hasUploadedFile) {
      const fileName = (resource.fileName || 'study-resource').replace(/[\\/]/g, '_');
      storagePath = `${userId}/${id}/${fileName}`;
      const { error: uploadError } = await supabase.storage
        .from(BUCKET_NAME)
        .upload(storagePath, resource.uploadedFile, {
          contentType: resource.uploadedFile.type || 'application/octet-stream',
          upsert: false
        });
      if (uploadError) throw uploadError;

      const { data: publicUrlData } = supabase.storage.from(BUCKET_NAME).getPublicUrl(storagePath);
      fileUrl = publicUrlData.publicUrl;
    }

    const savedResource = {
      ...serializableResource(resource),
      id,
      ownerUid: userId,
      storagePath,
      fileUrl,
      imageUrl: ['png', 'jpg', 'jpeg'].includes(resource.fileType) ? fileUrl : null,
      pdfUrl: resource.fileType === 'pdf' ? fileUrl : null
    };
    const { error: insertError } = await supabase
      .from(TABLE_NAME)
      .insert({ id, owner_uid: userId, data: savedResource });
    if (insertError) throw insertError;

    return { ...savedResource, cloudStored: true, uploadedFile: null };
  } catch (error) {
    if (hasUploadedFile && storagePath) {
      const { error: cleanupError } = await supabase.storage.from(BUCKET_NAME).remove([storagePath]);
      if (cleanupError) {
        throw new Error(`${error.message}; uploaded file cleanup failed: ${cleanupError.message}`, { cause: error });
      }
    }
    throw error;
  }
}

export async function updateStoredResource(resource) {
  const { supabase } = await getAuthenticatedSupabase();
  const { data, error } = await supabase
    .from(TABLE_NAME)
    .update({ data: serializableResource(resource) })
    .eq('id', resource.id)
    .select('id')
    .maybeSingle();
  if (error) throw error;
  if (!data) throw new Error('Supabase did not allow this resource update. Check your table row-level security policies.');
}

export async function deleteStoredResource(resourceId) {
  const { supabase } = await getAuthenticatedSupabase();
  const { data: resource, error: lookupError } = await supabase
    .from(TABLE_NAME)
    .select('data')
    .eq('id', resourceId)
    .maybeSingle();
  if (lookupError) throw lookupError;
  if (!resource) throw new Error('Resource was not found in Supabase.');

  if (resource.data.storagePath) {
    const { error: storageError } = await supabase.storage
      .from(BUCKET_NAME)
      .remove([resource.data.storagePath]);
    if (storageError) throw storageError;
  }

  const { data, error } = await supabase
    .from(TABLE_NAME)
    .delete()
    .eq('id', resourceId)
    .select('id')
    .maybeSingle();
  if (error) throw error;
  if (!data) throw new Error('Supabase did not allow deleting this resource. Check your table row-level security policies.');
}

export async function migrateLegacyResources(resources, defaultResourceIds) {
  if (resources.length === 0) return;
  const { supabase } = await getAuthenticatedSupabase();
  const { data: existing, error } = await supabase.from(TABLE_NAME).select('id');
  if (error) throw error;
  const existingIds = new Set(existing.map(resource => resource.id));
  const defaultIds = new Set(defaultResourceIds);
  const migrationErrors = [];

  for (const resource of resources) {
    if (defaultIds.has(resource.id) || existingIds.has(resource.id)) continue;
    try {
      await createStoredResource(resource);
    } catch (migrationError) {
      migrationErrors.push(`${resource.title}: ${migrationError.message}`);
    }
  }
  if (migrationErrors.length > 0) {
    throw new Error(migrationErrors.join('; '));
  }
}

export async function subscribeToStoredResources(onResources, onError) {
  const { supabase } = await getAuthenticatedSupabase();
  await fetchCloudResources(supabase, onResources, onError);

  const channel = supabase
    .channel('public-resources-sync')
    .on('postgres_changes', {
      event: '*',
      schema: 'public',
      table: TABLE_NAME
    }, () => {
      fetchCloudResources(supabase, onResources, onError).catch(onError);
    })
    .subscribe(status => {
      if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
        onError(new Error(`Supabase realtime subscription failed: ${status}`));
      }
    });

  return () => {
    supabase.removeChannel(channel);
  };
}
