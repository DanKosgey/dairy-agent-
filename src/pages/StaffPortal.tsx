import React, { useState, useEffect } from 'react';
import { Task } from '@/types/task';
import { FileEvidenceUpload } from '@/components/FileEvidenceUpload';
import { StaffChatWidget } from '@/components/StaffChatWidget';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import StaffDashboard from '../components/StaffDashboard';
import TaskMarketplace from '../components/TaskMarketplace';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';

// Mock user for demo (replace with real auth)
const user = { id: 'staff1', name: 'Jane Staff', role: 'staff' };

export default function StaffPortal() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [loc, setLoc] = useState('');
  const [budget, setBudget] = useState<number>(0);

  useEffect(() => {
    fetch(`/api/tasks?createdBy=${user.id}`)
      .then(r => r.json())
      .then(setTasks);
  }, []);

  const submitTask = async () => {
    await fetch('/api/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, description: desc, location: loc, budget, createdBy: user.id }),
    });
    setTitle(''); setDesc(''); setLoc(''); setBudget(0); setShowForm(false);
    fetch(`/api/tasks?createdBy=${user.id}`)
      .then(r => r.json())
      .then(setTasks);
  };

  return (
    <div className="p-6 min-h-screen bg-gradient-to-br from-emerald-50 via-white to-blue-50">
      <div className="max-w-3xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold">Welcome to DairyChain Pro Elite</h1>
            <p className="text-gray-600 mt-2">Your professional dairy management platform</p>
          </div>
          <Button className="bg-gradient-to-r from-purple-600 to-blue-600 text-white">
            Elite Staff Member
          </Button>
        </div>

        <Tabs defaultValue="dashboard" className="space-y-6">
          <TabsList className="grid grid-cols-3 w-[400px]">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="marketplace">Task Marketplace</TabsTrigger>
            <TabsTrigger value="rewards">Rewards</TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard">
            <StaffDashboard />
          </TabsContent>

          <TabsContent value="marketplace">
            <TaskMarketplace />
          </TabsContent>

          <TabsContent value="rewards">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="p-6">
                <h3 className="text-xl font-semibold mb-4">Current Balance</h3>
                <div className="text-4xl font-bold text-green-600">$2,450</div>
                <p className="text-sm text-gray-500 mt-2">Available for withdrawal</p>
                <Button className="w-full mt-4">Withdraw Funds</Button>
              </Card>

              <Card className="p-6">
                <h3 className="text-xl font-semibold mb-4">Next Milestone</h3>
                <div className="text-2xl font-bold text-purple-600">Elite Status</div>
                <p className="text-sm text-gray-500 mt-2">Complete 5 more premium tasks</p>
                <div className="mt-4 h-2 bg-gray-200 rounded-full">
                  <div className="h-full bg-purple-600 rounded-full" style={{ width: '75%' }}></div>
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="text-xl font-semibold mb-4">Bonus Opportunities</h3>
                <ul className="space-y-2">
                  <li className="flex justify-between">
                    <span>Weekend Premium</span>
                    <span className="text-green-600">+25%</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Quick Response</span>
                    <span className="text-green-600">+15%</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Quality Bonus</span>
                    <span className="text-green-600">+30%</span>
                  </li>
                </ul>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
      <StaffChatWidget />
    </div>
  );
}
