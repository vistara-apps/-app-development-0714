import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from './ui/Card';
import { Badge } from './ui/Badge';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Clock, TrendingUp } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

export const Usage = () => {
  const { usageLogs, aiModules } = useApp();

  // Calculate usage statistics
  const totalCreditsUsed = usageLogs.reduce((sum, log) => sum + log.creditsUsed, 0);
  
  const moduleUsage = aiModules.map(module => ({
    name: module.name,
    credits: usageLogs
      .filter(log => log.moduleId === module.moduleId)
      .reduce((sum, log) => sum + log.creditsUsed, 0),
    count: usageLogs.filter(log => log.moduleId === module.moduleId).length
  })).filter(item => item.count > 0);

  const pieColors = ['#3B82F6', '#8B5CF6', '#10B981', '#F59E0B', '#EF4444', '#6366F1'];

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-white mb-4">Usage Analytics</h2>
        <p className="text-white/80">
          Track your AI tool usage and optimize your spending
        </p>
      </div>

      {/* Usage Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="text-center py-6">
            <TrendingUp className="h-8 w-8 text-green-400 mx-auto mb-2" />
            <p className="text-white/60 text-sm">Total Credits Used</p>
            <p className="text-2xl font-bold text-white">{totalCreditsUsed}</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="text-center py-6">
            <Clock className="h-8 w-8 text-blue-400 mx-auto mb-2" />
            <p className="text-white/60 text-sm">Total Runs</p>
            <p className="text-2xl font-bold text-white">{usageLogs.length}</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="text-center py-6">
            <div className="h-8 w-8 bg-purple-400 rounded-full mx-auto mb-2 flex items-center justify-center">
              <span className="text-white font-bold">$</span>
            </div>
            <p className="text-white/60 text-sm">Avg Cost/Run</p>
            <p className="text-2xl font-bold text-white">
              {usageLogs.length > 0 ? Math.round(totalCreditsUsed / usageLogs.length) : 0}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Usage by Tool</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={moduleUsage}>
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false}
                  tick={{ fontSize: 12 }}
                  angle={-45}
                  textAnchor="end"
                />
                <YAxis axisLine={false} tickLine={false} />
                <Bar dataKey="credits" fill="#3B82F6" radius={4} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={moduleUsage}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  dataKey="credits"
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                >
                  {moduleUsage.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={pieColors[index % pieColors.length]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recent Usage */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          {usageLogs.length === 0 ? (
            <p className="text-white/60 text-center py-8">No usage data yet. Start using AI tools!</p>
          ) : (
            <div className="space-y-3">
              {usageLogs.slice(0, 10).map(log => {
                const module = aiModules.find(m => m.moduleId === log.moduleId);
                return (
                  <div key={log.logId} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <span className="text-xl">{module?.icon}</span>
                      <div>
                        <p className="text-white font-medium">{module?.name}</p>
                        <p className="text-white/60 text-sm">
                          {new Date(log.timestamp).toLocaleString()}
                        </p>
                      </div>
                    </div>
                    <Badge variant="secondary">
                      -{log.creditsUsed} credits
                    </Badge>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};