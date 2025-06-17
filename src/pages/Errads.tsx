import { useState, useEffect } from 'react';
import { Task } from '@/types/task';

// Mock user role for demo (replace with real auth)
const user = { id: 'admin1', role: 'manager' as 'staff' | 'manager' };

export default function Errads() {
  const [status, setStatus] = useState<'pending'|'in_progress'|'evidence_submitted'|'completed'>('pending');
  const [tasks, setTasks]   = useState<Task[]>([]);

  useEffect(() => {
    fetch(`/api/tasks?status=${status}`)
      .then(r => r.json())
      .then(setTasks);
  }, [status]);

  const advance = async (id: string) => {
    let url = `/api/tasks/${id}/approve`;
    if (status === 'approved') url = `/api/tasks/${id}/start`;
    if (status === 'in_progress') url = `/api/tasks/${id}/submit-evidence`;
    if (status === 'evidence_submitted') url = `/api/tasks/${id}/complete`;
    await fetch(url, { method: 'PUT' });
    setTasks(tasks.filter(t => t.id !== id));
  };

  return (
    <div className="p-6 min-h-screen bg-gradient-to-br from-emerald-50 via-white to-blue-50">
      <h1 className="text-3xl font-bold mb-6 text-emerald-700 flex items-center gap-2">
        <span>📢</span> Admin Requests & Approvals
      </h1>
      <div className="flex space-x-4 mb-6">
        {['pending','in_progress','evidence_submitted','completed'].map(s => (
          <button
            key={s}
            className={`px-4 py-2 rounded ${
              s===status ? 'bg-green-600 text-white' : 'bg-gray-200'
            }`}
            onClick={()=>setStatus(s as any)}
          >
            {s.replace('_',' ').toUpperCase()}
          </button>
        ))}
      </div>
      <div className="grid gap-6">
        {tasks.map(task => (
          <div key={task.id} className="bg-white p-5 rounded shadow">
            <h3 className="font-semibold">{task.title}</h3>
            <p className="text-sm text-gray-600 mb-2">{task.description}</p>
            <div className="flex items-center justify-between text-sm">
              <span>📍 {task.location}</span>
              <span>💰 Ksh {task.budget}</span>
              <span className="px-2 py-1 bg-blue-100 rounded text-blue-800">
                {task.status.replace('_',' ')}
              </span>
            </div>
            {status !== 'completed' && (
              <button
                className="mt-4 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
                onClick={()=>advance(task.id)}
              >
                {status === 'pending' ? 'Approve & Fund' :
                 status === 'in_progress' ? 'Mark In Progress' :
                 status === 'evidence_submitted' ? 'Approve Payment' :
                 ''}
              </button>
            )}
            {status === 'evidence_submitted' && task.evidenceUrls.length > 0 && (
              <div className="mt-3 flex space-x-2">
                {task.evidenceUrls.map((url,i)=>(
                  <img key={i} src={url} className="h-24 rounded object-cover" />
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
