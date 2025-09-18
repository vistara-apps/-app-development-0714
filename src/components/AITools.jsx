import React, { useState } from 'react';
import { AIModuleCard } from './AIModuleCard';
import { Input } from './ui/Input';
import { Badge } from './ui/Badge';
import { Search, Filter } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

export const AITools = () => {
  const { aiModules } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', ...new Set(aiModules.map(module => module.category))];

  const filteredModules = aiModules.filter(module => {
    const matchesSearch = module.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         module.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || module.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-white mb-4">AI Tools Marketplace</h2>
        <p className="text-white/80 max-w-2xl mx-auto">
          Choose from our collection of specialized AI tools to power your business decisions
        </p>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1">
          <Input
            placeholder="Search AI tools..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            icon={<Search size={18} />}
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-lg border transition-all ${
                selectedCategory === category
                  ? 'bg-white text-gray-900 border-white'
                  : 'bg-white/10 text-white border-white/30 hover:bg-white/20'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* AI Tools Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredModules.map(module => (
          <AIModuleCard key={module.moduleId} module={module} />
        ))}
      </div>

      {filteredModules.length === 0 && (
        <div className="text-center py-12">
          <Filter className="h-12 w-12 text-white/40 mx-auto mb-4" />
          <p className="text-white/60">No AI tools found matching your criteria</p>
        </div>
      )}
    </div>
  );
};