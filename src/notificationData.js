import { Upload, MessageSquare, Award, CheckCheck } from 'lucide-react';

export const initialNotifications = [
  { id: 1, type: 'resource', title: 'New resource in Data Structures', text: 'Sneha Patel uploaded “Graph Algorithms Quick Revision”.', time: '1 hour ago', unread: true, icon: Upload, color: '#818cf8' },
  { id: 2, type: 'comment', title: 'New reply on your upload', text: 'Rohan replied to your Operating Systems notes.', time: '3 hours ago', unread: true, icon: MessageSquare, color: '#22d3ee' },
  { id: 3, type: 'achievement', title: 'Reputation milestone reached', text: 'You earned 30 reputation points for helping peers.', time: 'Yesterday', unread: false, icon: Award, color: '#fbbf24' },
  { id: 4, type: 'system', title: 'Submission status updated', text: 'Your Software Engineering case study was marked as submitted.', time: '2 days ago', unread: false, icon: CheckCheck, color: '#34d399' }
];
