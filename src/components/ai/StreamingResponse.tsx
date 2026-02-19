'use client';

import { useState, useEffect, useRef } from 'react';
import { Bot, Copy, Check, RefreshCw } from 'lucide-react';
import { useAIStore } from '@/store/aiStore';
import { cn } from '@/lib/utils';

export default function StreamingResponse() {
  const { messages, isStreaming, streamedResponse, selectedModel } = useAIStore();
  const [copiedMessageId, setCopiedMessageId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, streamedResponse]);

  const copyToClipboard = async (text: string, messageId: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedMessageId(messageId);
      setTimeout(() => setCopiedMessageId(null), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <div className="flex flex-col h-[500px] bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg">
            <Bot size={20} className="text-white" />
          </div>
          <div>
            <h3 className="font-semibold">{selectedModel?.name || 'AI Assistant'}</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {selectedModel?.provider || 'Unknown'} • {selectedModel?.maxTokens?.toLocaleString() || '0'} tokens
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <div
            className={cn(
              'px-3 py-1 rounded-full text-xs font-medium',
              selectedModel?.status === 'active'
                ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                : selectedModel?.status === 'maintenance'
                ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
                : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
            )}
          >
            {selectedModel?.status ? selectedModel.status.charAt(0).toUpperCase() + selectedModel.status.slice(1) : 'Unknown'}
          </div>
        </div>
      </div>

      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {messages.map((message) => (
          <div
            key={message.id}
            className={cn(
              'flex gap-4',
              message.role === 'user' ? 'justify-end' : 'justify-start'
            )}
          >
            {message.role === 'assistant' && (
              <div className="flex-shrink-0">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
                  <Bot size={16} className="text-white" />
                </div>
              </div>
            )}
            
            <div
              className={cn(
                'max-w-[70%] rounded-2xl p-4',
                message.role === 'user'
                  ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-br-none'
                  : 'bg-gray-100 dark:bg-gray-900 rounded-bl-none'
              )}
            >
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs font-medium opacity-75">
                  {message.role === 'user' ? 'You' : message.model}
                </span>
                <button
                  onClick={() => copyToClipboard(message.content, message.id)}
                  className="p-1 hover:bg-white/10 dark:hover:bg-gray-800 rounded"
                >
                  {copiedMessageId === message.id ? (
                    <Check size={14} />
                  ) : (
                    <Copy size={14} />
                  )}
                </button>
              </div>
              <p className="whitespace-pre-wrap">{message.content}</p>
              <p className="text-xs opacity-50 mt-2" suppressHydrationWarning>
                {new Date(message.timestamp).toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </p>
            </div>

            {message.role === 'user' && (
              <div className="flex-shrink-0">
                <div className="w-8 h-8 rounded-full bg-gray-300 dark:bg-gray-700 flex items-center justify-center">
                  <span className="text-sm font-semibold">JD</span>
                </div>
              </div>
            )}
          </div>
        ))}

        {/* Streaming Response */}
        {isStreaming && streamedResponse && (
          <div className="flex gap-4">
            <div className="flex-shrink-0">
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
                <Bot size={16} className="text-white" />
              </div>
            </div>
            <div className="max-w-[70%] rounded-2xl rounded-bl-none p-4 bg-gray-100 dark:bg-gray-900">
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs font-medium opacity-75">
                  {selectedModel?.name || 'AI Assistant'}
                </span>
                <div className="flex items-center space-x-2">
                  <RefreshCw size={14} className="animate-spin" />
                </div>
              </div>
              <p className="whitespace-pre-wrap">{streamedResponse}</p>
              <div className="flex items-center space-x-2 mt-2">
                <div className="flex space-x-1">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="w-1 h-1 bg-gray-400 rounded-full animate-pulse"
                      style={{ animationDelay: `${i * 0.2}s` }}
                    />
                  ))}
                </div>
                <span className="text-xs opacity-50">Typing...</span>
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>
    </div>
  );
}