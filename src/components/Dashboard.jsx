import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from './ui/Card';
import { Badge } from './ui/Badge';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, LineChart, Line } from 'recharts';
import { TrendingUp, Zap, CreditCard, Activity } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

export const Dashboard = () => {
  const { user, usageLogs, aiModules } = useApp();

  const usageData = [
    { name: 'Mon', usage: 12 },
    { name: 'Tue', usage: 19 },
    { name: 'Wed', usage: 8 },
    { name: 'Thu', usage: 25 },
    { name: 'Fri', usage: 18 },
    { name: 'Sat', usage: 9 },
    { name: 'Sun', usage: 14 },
  ];

  const creditsData = [
    { name: 'Week 1', credits: 1200 },
    { name: 'Week 2', credits: 950 },
    { name: 'Week 3', credits: 800 },
    { name: 'Week 4', credits: 1000 },
  ];

  const topModules = aiModules
    .map(module => ({
      ...module,
      usage: usageLogs.filter(log => log.moduleId === module.moduleId).length
    }))
    .sort((a, b) => b.usage - a.usage)
    .slice(0, 3);

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="text-center py-8">
        <h1 className="text-4xl font-bold text-white mb-4">
          Welcome to SmartPay AI
        </h1>
        <p className="text-xl text-white/80 max-w-3xl mx-auto">
          AI-powered market intelligence and on-demand AI tools for smarter business decisions
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="flex items-center justify-between p-6">
            <div>
              <p className="text-white/60 text-sm">Credits Balance</p>
              <p className="text-2xl font-bold text-white">
                {user.creditsBalance.toLocaleString()}
              </p>
            </div>
            <CreditCard className="h-8 w-8 text-blue-400" />
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center justify-between p-6">
            <div>
              <p className="text-white/60 text-sm">Tools Used</p>
              <p className="text-2xl font-bold text-white">{usageLogs.length}</p>
            </div>
            <Zap className="h-8 w-8 text-yellow-400" />
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center justify-between p-6">
            <div>
              <p className="text-white/60 text-sm">This Week</p>
              <p className="text-2xl font-bold text-white">+23%</p>
            </div>
            <TrendingUp className="h-8 w-8 text-green-400" />
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center justify-between p-6">
            <div>
              <p className="text-white/60 text-sm">Active Status</p>
              <Badge variant="success">Online</Badge>
            </div>
            <Activity className="h-8 w-8 text-purple-400" />
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Usage This Week</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={usageData}>
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Bar dataKey="usage" fill="#3B82F6" radius={4} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Credits Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={creditsData}>
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Line 
                  type="monotone" 
                  dataKey="credits" 
                  stroke="#8B5CF6" 
                  strokeWidth={3}
                  dot={{ fill: '#8B5CF6', strokeWidth: 2, r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Popular Tools */}
      <Card>
        <CardHeader>
          <CardTitle>Most Popular AI Tools</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {topModules.map((module, index) => (
              <div key={module.moduleId} className="flex items-center space-x-3 p-4 bg-white/5 rounded-lg">
                <span className="text-2xl">{module.icon}</span>
                <div className="flex-1">
                  <h4 className="text-white font-medium">{module.name}</h4>
                  <p className="text-white/60 text-sm">{module.usage} uses</p>
                </div>
                <Badge variant={index === 0 ? 'success' : index === 1 ? 'warning' : 'secondary'}>
                  #{index + 1}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};