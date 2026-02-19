'use client';

import { useState } from 'react';
import {
  Cpu,
  Zap,
  DollarSign,
  Check,
  AlertCircle,
  BarChart3,
  Settings,
} from 'lucide-react';
import { useAIStore } from '@/store/aiStore';
import { cn } from '@/lib/utils';

export default function ModelSelector() {
  const { models, selectedModel, setSelectedModel, updateModelStatus } = useAIStore();
  const [expandedModel, setExpandedModel] = useState<string | null>(null);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'maintenance':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'offline':
        return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
    }
  };

  const handleStatusToggle = (modelId: string, currentStatus: string) => {
    let newStatus: 'active' | 'maintenance' | 'offline';
    if (currentStatus === 'active') {
      newStatus = 'maintenance';
    } else if (currentStatus === 'maintenance') {
      newStatus = 'offline';
    } else {
      newStatus = 'active';
    }
    updateModelStatus(modelId, newStatus);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
      <div className="mb-6">
        <h3 className="text-lg font-semibold">AI Models</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Select and configure your AI models
        </p>
      </div>
      
      <div className="space-y-4">
        {models.map((model) => (
          <div
            key={model.id}
            className={cn(
              'border rounded-xl p-4 transition-all duration-200',
              selectedModel?.id === model.id
                ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
            )}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => setSelectedModel(model.id)}
                  className={cn(
                    'w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors',
                    selectedModel?.id === model.id
                      ? 'bg-blue-500 border-blue-500'
                      : 'border-gray-300 dark:border-gray-600'
                  )}
                >
                  {selectedModel?.id === model.id && (
                    <Check size={12} className="text-white" />
                  )}
                </button>
                <div>
                  <div className="flex items-center space-x-2">
                    <Cpu size={16} className="text-gray-400" />
                    <h4 className="font-semibold">{model.name}</h4>
                    <span
                      className={cn(
                        'px-2 py-0.5 rounded-full text-xs font-medium',
                        getStatusColor(model.status)
                      )}
                    >
                      {model.status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500">{model.provider}</p>
                </div>
              </div>
              <button
                onClick={() =>
                  setExpandedModel(expandedModel === model.id ? null : model.id)
                }
                className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
              >
                <Settings size={18} className="text-gray-400" />
              </button>
            </div>
            
            {expandedModel === model.id && (
              <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700 space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-900 rounded">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Cost</span>
                    <span className="font-medium flex items-center">
                      <DollarSign size={14} />
                      {model.costPerToken}/token
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-900 rounded">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Max Tokens</span>
                    <span className="font-medium">{model.maxTokens.toLocaleString()}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handleStatusToggle(model.id, model.status)}
                    className="flex-1 px-3 py-2 text-sm font-medium rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                  >
                    Toggle Status
                  </button>
                  <button className="px-3 py-2 text-sm font-medium rounded-lg bg-blue-500 text-white hover:bg-blue-600 transition-colors">
                    Configure
                  </button>
                </div>
              </div>
            )}
            
            <div className="mt-3 grid grid-cols-3 gap-2">
              <div className="flex items-center space-x-1">
                <DollarSign size={14} className="text-gray-400" />
                <span className="text-sm">
                  ${model.costPerToken}/token
                </span>
              </div>
              <div className="flex items-center space-x-1">
                <Zap size={14} className="text-gray-400" />
                <span className="text-sm">
                  {model.maxTokens.toLocaleString()} tokens
                </span>
              </div>
              <div className="flex items-center justify-end">
                <button
                  onClick={() => setExpandedModel(model.id)}
                  className="text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400"
                >
                  Details
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-6 p-4 bg-gradient-to-r from-gray-50 to-blue-50 dark:from-gray-900/30 dark:to-blue-900/20 rounded-lg">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
            <BarChart3 size={20} className="text-blue-600 dark:text-blue-400" />
          </div>
          <div>
            <p className="font-medium">Model Performance</p>
            <p className="text-sm text-gray-500">
              GPT-4 Turbo has the lowest latency (124ms avg)
            </p>
          </div>
        </div>
        <button className="w-full mt-3 px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg hover:opacity-90 transition-opacity">
          Add New Model
        </button>
      </div>
    </div>
  );
}