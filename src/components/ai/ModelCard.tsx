'use client';

import { useState } from 'react';
import {
  Cpu,
  Zap,
  DollarSign,
  Clock,
  Shield,
  BarChart3,
  Settings,
  Check,
  AlertTriangle,
  Wifi,
  WifiOff,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAIStore } from '@/store/aiStore';
import Progress from '@/components/ui/Progress';
import Badge from '@/components/ui/Badge';

interface ModelCardProps {
  model: any;
  isSelected?: boolean;
  compact?: boolean;
  onSelect?: (model: any) => void;
  showDetails?: boolean;
}

export default function ModelCard({
  model,
  isSelected = false,
  compact = false,
  onSelect,
  showDetails = false,
}: ModelCardProps) {
  const [expanded, setExpanded] = useState(showDetails);
  const { updateModelStatus } = useAIStore();

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'active':
        return {
          color: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
          icon: Wifi,
          label: 'Active',
        };
      case 'maintenance':
        return {
          color: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
          icon: AlertTriangle,
          label: 'Maintenance',
        };
      case 'offline':
        return {
          color: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
          icon: WifiOff,
          label: 'Offline',
        };
      default:
        return {
          color: 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400',
          icon: Wifi,
          label: 'Unknown',
        };
    }
  };

  const getProviderColor = (provider: string) => {
    const colors: Record<string, string> = {
      OpenAI: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
      Anthropic: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
      Google: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
      Meta: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400',
    };
    return colors[provider] || 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
  };

  const StatusIcon = getStatusConfig(model.status).icon;

  const handleToggleStatus = (e: React.MouseEvent) => {
    e.stopPropagation();
    const statuses = ['active', 'maintenance', 'offline'];
    const currentIndex = statuses.indexOf(model.status);
    const nextIndex = (currentIndex + 1) % statuses.length;
    updateModelStatus(model.id, statuses[nextIndex] as any);
  };

  if (compact) {
    return (
      <div
        onClick={() => onSelect?.(model)}
        className={cn(
          'flex items-center justify-between p-3 rounded-lg border cursor-pointer transition-all',
          isSelected
            ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
            : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
        )}
      >
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-gray-100 dark:bg-gray-800 rounded-lg">
            <Cpu size={16} className="text-gray-600 dark:text-gray-400" />
          </div>
          <div>
            <p className="font-medium text-sm">{model.name}</p>
            <p className="text-xs text-gray-500">{model.provider}</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <div className="text-right">
            <p className="text-sm font-medium">${model.costPerToken}</p>
            <p className="text-xs text-gray-500">per token</p>
          </div>
          {isSelected && <Check size={16} className="text-blue-500" />}
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        'bg-white dark:bg-gray-800 rounded-xl border p-4 transition-all hover:shadow-lg',
        isSelected
          ? 'border-blue-500 ring-2 ring-blue-500/20'
          : 'border-gray-200 dark:border-gray-700'
      )}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start space-x-3">
          <div className="p-2 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-lg">
            <Cpu size={20} className="text-blue-600 dark:text-blue-400" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="font-semibold">{model.name}</h3>
              <span className={cn('px-2 py-0.5 rounded-full text-xs', getProviderColor(model.provider))}>
                {model.provider}
              </span>
            </div>
            <p className="text-sm text-gray-500 mt-1">{model.description}</p>
          </div>
        </div>
        <div className="flex flex-col items-end space-y-2">
          <button
            onClick={handleToggleStatus}
            className={cn(
              'px-3 py-1 rounded-full text-xs font-medium flex items-center space-x-1',
              getStatusConfig(model.status).color
            )}
          >
            <StatusIcon size={12} />
            <span>{getStatusConfig(model.status).label}</span>
          </button>
          <button
            onClick={() => setExpanded(!expanded)}
            className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
          >
            <Settings size={16} className="text-gray-400" />
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
        <div className="bg-gray-50 dark:bg-gray-900/50 rounded-lg p-3">
          <div className="flex items-center justify-between mb-1">
            <DollarSign size={14} className="text-gray-400" />
            <span className="text-xs text-gray-500">Cost</span>
          </div>
          <p className="font-semibold">${model.costPerToken}/token</p>
        </div>
        <div className="bg-gray-50 dark:bg-gray-900/50 rounded-lg p-3">
          <div className="flex items-center justify-between mb-1">
            <Zap size={14} className="text-gray-400" />
            <span className="text-xs text-gray-500">Tokens</span>
          </div>
          <p className="font-semibold">{model.maxTokens.toLocaleString()}</p>
        </div>
        <div className="bg-gray-50 dark:bg-gray-900/50 rounded-lg p-3">
          <div className="flex items-center justify-between mb-1">
            <Clock size={14} className="text-gray-400" />
            <span className="text-xs text-gray-500">Context</span>
          </div>
          <p className="font-semibold">{model.contextWindow?.toLocaleString() || model.maxTokens.toLocaleString()}</p>
        </div>
        <div className="bg-gray-50 dark:bg-gray-900/50 rounded-lg p-3">
          <div className="flex items-center justify-between mb-1">
            <Shield size={14} className="text-gray-400" />
            <span className="text-xs text-gray-500">Rate Limit</span>
          </div>
          <p className="font-semibold">60/min</p>
        </div>
      </div>

      {/* Capabilities */}
      <div className="mb-4">
        <p className="text-sm font-medium mb-2">Capabilities</p>
        <div className="flex flex-wrap gap-2">
          {(model.capabilities || ['Text Generation', 'Code', 'Reasoning']).slice(0, 3).map((capability: string) => (
            <Badge key={capability} variant="secondary" size="sm">
              {capability}
            </Badge>
          ))}
          {(model.capabilities || []).length > 3 && (
            <Badge variant="outline" size="sm">
              +{(model.capabilities || []).length - 3} more
            </Badge>
          )}
        </div>
      </div>

      {/* Expanded Details */}
      {expanded && (
        <div className="pt-4 border-t border-gray-200 dark:border-gray-700 space-y-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Performance</span>
              <span className="text-sm text-gray-500">This month</span>
            </div>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Success Rate</span>
                  <span className="font-medium">98.2%</span>
                </div>
                <Progress value={98.2} max={100} variant="success" />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Avg. Latency</span>
                  <span className="font-medium">245ms</span>
                </div>
                <Progress value={75} max={100} variant="warning" />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Usage</span>
                  <span className="font-medium">78%</span>
                </div>
                <Progress value={78} max={100} />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => onSelect?.(model)}
              className={cn(
                'py-2 rounded-lg font-medium transition-colors',
                isSelected
                  ? 'bg-blue-500 text-white hover:bg-blue-600'
                  : 'bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600'
              )}
            >
              {isSelected ? 'Selected' : 'Select Model'}
            </button>
            <button className="py-2 rounded-lg font-medium bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
              <BarChart3 size={16} className="inline mr-2" />
              Analytics
            </button>
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <Clock size={14} className="text-gray-400" />
              <span className="text-sm text-gray-500">
                Updated {new Date().toLocaleDateString()}
              </span>
            </div>
          </div>
          <button
            onClick={() => onSelect?.(model)}
            className={cn(
              'px-4 py-2 rounded-lg font-medium text-sm transition-colors',
              isSelected
                ? 'bg-blue-500 text-white hover:bg-blue-600'
                : 'border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700'
            )}
          >
            {isSelected ? 'Using Now' : 'Use This Model'}
          </button>
        </div>
      </div>
    </div>
  );
}