import React, { useState, useEffect } from 'react';
import { Task, TaskStatus } from '@/types/task';
import { TaskCard } from '@/components/TaskCard';
import { NewTaskForm } from '@/components/NewTaskForm';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { Loader2 } from 'lucide-react';

// Temporary dummy data - replace with API calls
const dummyTasks: Task[] = [
  {
    id: '1',
    title: 'Dairy Equipment Maintenance',
    description: 'Perform routine maintenance on milk processing equipment',
    location: 'Processing Plant A',
    budget: 25000,
    status: 'pending',
    createdBy: 'staff1',
    evidenceUrls: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    priority: 'high',
    deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '2',
    title: 'Quality Control Inspection',
    description: 'Conduct quality checks on milk samples from morning collection',
    location: 'Lab Room B',
    budget: 15000,
    status: 'in_progress',
    createdBy: 'staff2',
    approvedBy: 'admin1',
    evidenceUrls: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    priority: 'medium',
    deadline: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export default function TasksPage() {
  const [userRole] = useState<'staff' | 'admin'>('admin'); // Replace with actual auth
  const [activeTab, setActiveTab] = useState<TaskStatus>('pending');
  const [tasks, setTasks] = useState<Task[]>(dummyTasks);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  // Fetch tasks based on role and status
  useEffect(() => {
    const fetchTasks = async () => {
      setLoading(true);
      try {
        // Replace with actual API call
        const response = await new Promise<Task[]>((resolve) => {
          setTimeout(() => {
            resolve(dummyTasks.filter(task => 
              userRole === 'admin' ? task.status === activeTab 
              : task.createdBy === 'staff1' // Replace with actual staff ID
            ));
          }, 1000);
        });
        setTasks(response);
      } catch (error) {
        console.error('Error fetching tasks:', error);
        toast({
          title: 'Error',
          description: 'Failed to fetch tasks. Please try again.',
          variant: 'destructive',
        });
      } finally {
        setLoading(false);
      }
    };
    fetchTasks();
  }, [activeTab, userRole]);

  const handleTaskAction = async (action: string, task: Task) => {
    try {
      // Replace with actual API calls
      let newStatus: TaskStatus;
      switch (action) {
        case 'approve':
          newStatus = 'approved';
          break;
        case 'start':
          newStatus = 'in_progress';
          break;
        case 'submit':
          newStatus = 'evidence_submitted';
          break;
        case 'complete':
          newStatus = 'completed';
          break;
        default:
          return;
      }

      // Optimistic update
      setTasks(prev => prev.map(t => 
        t.id === task.id ? { ...t, status: newStatus } : t
      ));

      toast({
        title: 'Success',
        description: `Task ${action}ed successfully!`,
      });
    } catch (error) {
      console.error(`Error ${action}ing task:`, error);
      toast({
        title: 'Error',
        description: `Failed to ${action} task. Please try again.`,
        variant: 'destructive',
      });
    }
  };

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-8">
        {userRole === 'admin' ? 'Task Management' : 'My Tasks'}
      </h1>

      {userRole === 'staff' && (
        <NewTaskForm 
          onSubmit={async (data) => {
            // Replace with actual API call
            const newTask: Task = {
              ...data,
              id: Date.now().toString(),
              status: 'pending',
              createdBy: 'staff1', // Replace with actual staff ID
              evidenceUrls: [],
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
            };
            setTasks(prev => [...prev, newTask]);
            toast({
              title: 'Success',
              description: 'Task submitted successfully!',
            });
          }}
        />
      )}

      {userRole === 'admin' ? (
        <Tabs defaultValue="pending" className="space-y-6">
          <TabsList className="grid grid-cols-5 w-[600px]">
            <TabsTrigger 
              value="pending"
              onClick={() => setActiveTab('pending')}
            >
              Pending
            </TabsTrigger>
            <TabsTrigger 
              value="approved"
              onClick={() => setActiveTab('approved')}
            >
              Approved
            </TabsTrigger>
            <TabsTrigger 
              value="in_progress"
              onClick={() => setActiveTab('in_progress')}
            >
              In Progress
            </TabsTrigger>
            <TabsTrigger 
              value="evidence_submitted"
              onClick={() => setActiveTab('evidence_submitted')}
            >
              Evidence
            </TabsTrigger>
            <TabsTrigger 
              value="completed"
              onClick={() => setActiveTab('completed')}
            >
              Completed
            </TabsTrigger>
          </TabsList>

          {['pending', 'approved', 'in_progress', 'evidence_submitted', 'completed'].map((status) => (
            <TabsContent key={status} value={status}>
              {loading ? (
                <div className="flex justify-center items-center py-8">
                  <Loader2 className="w-8 h-8 animate-spin" />
                </div>
              ) : tasks.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  No {status.replace('_', ' ')} tasks found
                </div>
              ) : (
                <div className="grid gap-4">
                  {tasks.map((task) => (
                    <TaskCard
                      key={task.id}
                      task={task}
                      userRole={userRole}
                      onActionClick={handleTaskAction}
                    />
                  ))}
                </div>
              )}
            </TabsContent>
          ))}
        </Tabs>
      ) : (
        <div className="space-y-4">
          {loading ? (
            <div className="flex justify-center items-center py-8">
              <Loader2 className="w-8 h-8 animate-spin" />
            </div>
          ) : tasks.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              No tasks found
            </div>
          ) : (
            tasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                userRole={userRole}
                onActionClick={handleTaskAction}
              />
            ))
          )}
        </div>
      )}
    </div>
  );
}
