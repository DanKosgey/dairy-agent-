import React, { useState } from 'react';
import { Task, TaskStatus } from '@/types/task';
import { TaskCard } from '@/components/TaskCard';
import { NewTaskForm } from '@/components/NewTaskForm';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { Loader2 } from 'lucide-react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { TasksAPI } from '@/api/tasks';

// Backend-driven tasks

export default function TasksPage() {
  const [userRole] = useState<'staff' | 'admin'>('admin');
  const [activeTab, setActiveTab] = useState<TaskStatus>('pending');
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: tasks = [], isLoading: loading } = useQuery(
    {
      queryKey: ['tasks', activeTab],
      queryFn: async () => await TasksAPI.getTasks(activeTab),
      staleTime: 10_000,
    }
  );

  const mutation = useMutation({
    mutationFn: async ({ action, task }: { action: 'approve' | 'reject' | 'start' | 'submit' | 'complete'; task: Task; }) => {
      let updates: Partial<Task> = {};
      switch (action) {
        case 'approve':
          updates.status = 'approved';
          break;
        case 'start':
          updates.status = 'in_progress';
          break;
        case 'submit':
          updates.status = 'evidence_submitted';
          break;
        case 'complete':
          updates.status = 'completed';
          break;
        case 'reject':
          updates.status = 'rejected';
          break;
      }
      return await TasksAPI.updateTask(task.id, updates);
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['tasks'] });
      toast({ title: 'Success', description: 'Task updated successfully' });
    },
    onError: (error) => {
      console.error(error);
      toast({ title: 'Error', description: 'Failed to update task', variant: 'destructive' });
    }
  });

  const handleTaskAction = async (action: 'approve' | 'reject' | 'start' | 'submit' | 'complete', task: Task) => {
    await mutation.mutateAsync({ action, task });
  };

  const createTaskMutation = useMutation({
    mutationFn: async (data: Pick<Task, 'title' | 'description' | 'location' | 'budget'>) => {
      return await TasksAPI.createTask(data);
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['tasks'] });
      toast({ title: 'Success', description: 'Task submitted successfully!' });
    },
    onError: () => {
      toast({ title: 'Error', description: 'Failed to submit task', variant: 'destructive' });
    }
  });

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-8">
        {userRole === 'admin' ? 'Task Management' : 'My Tasks'}
      </h1>

      {userRole === 'staff' && (
        <NewTaskForm 
          onSubmit={async (data) => {
            await createTaskMutation.mutateAsync(data);
          }}
          isLoading={createTaskMutation.isPending}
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
