'use client';

import { useState, useRef, useEffect } from 'react';
import {
  Send,
  Mic,
  Image,
  FileText,
  Settings,
  Zap,
  X,
  Smile,
} from 'lucide-react';
import { useAIStore } from '@/store/aiStore';
import { toast } from 'react-hot-toast';

export default function PromptInput() {
  const {
    currentPrompt,
    setCurrentPrompt,
    sendPrompt,
    isStreaming,
    selectedModel,
    temperature,
    maxTokens,
    topP,
  } = useAIStore();
  
  const [showSettings, setShowSettings] = useState(false);
  const [localTemperature, setLocalTemperature] = useState(temperature);
  const [localMaxTokens, setLocalMaxTokens] = useState(maxTokens);
  const [localTopP, setLocalTopP] = useState(topP);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const examplePrompts = [
    "Explain quantum computing in simple terms",
    "Write a Python function to sort a list",
    "What are the benefits of renewable energy?",
    "Generate a marketing copy for a new AI product",
    "Translate 'Hello, world!' to Spanish",
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentPrompt.trim()) {
      toast.error('Please enter a prompt');
      return;
    }
    
    if (isStreaming) {
      toast.error('Please wait for current response to complete');
      return;
    }

    try {
      await sendPrompt();
      toast.success('AI is responding...');
    } catch (error) {
      toast.error('Failed to send prompt');
    }
  };

  const handleExampleClick = (prompt: string) => {
    setCurrentPrompt(prompt);
    if (textareaRef.current) {
      textareaRef.current.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const adjustTextareaHeight = () => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = `${Math.min(textarea.scrollHeight, 150)}px`;
    }
  };

  useEffect(() => {
    adjustTextareaHeight();
  }, [currentPrompt]);

  const handleSettingChange = () => {
    useAIStore.setState({
      temperature: localTemperature,
      maxTokens: localMaxTokens,
      topP: localTopP,
    });
    setShowSettings(false);
    toast.success('Settings updated');
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
      {/* Example Prompts */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between mb-2">
          <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
            Try these examples:
          </p>
          <div className="flex items-center space-x-2">
            <div className="flex items-center space-x-1 text-sm">
              <Zap size={14} className="text-yellow-500" />
              <span className="font-medium">
                ${selectedModel?.costPerToken || 0}/token
              </span>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {examplePrompts.map((prompt, index) => (
            <button
              key={index}
              onClick={() => handleExampleClick(prompt)}
              className="px-3 py-1.5 text-sm bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition-colors"
            >
              {prompt}
            </button>
          ))}
        </div>
      </div>

      {/* Main Input Area */}
      <form onSubmit={handleSubmit} className="p-4">
        <div className="relative">
          <textarea
            ref={textareaRef}
            value={currentPrompt}
            onChange={(e) => setCurrentPrompt(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={`Ask ${selectedModel?.name || 'AI'} anything...`}
            className="w-full p-4 pr-24 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none outline-none transition-all"
            rows={3}
            disabled={isStreaming}
          />
          
          <div className="absolute right-4 top-4 flex flex-col items-end space-y-2">
            <button
              type="button"
              onClick={() => setShowSettings(!showSettings)}
              className="p-2 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition-colors"
            >
              <Settings size={18} />
            </button>
            <button
              type="submit"
              disabled={!currentPrompt.trim() || isStreaming}
              className="p-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center"
            >
              {isStreaming ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <Send size={18} />
              )}
            </button>
          </div>
        </div>

        {/* Bottom Controls */}
        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center space-x-3">
            <button
              type="button"
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
              title="Voice Input"
            >
              <Mic size={18} />
            </button>
            <button
              type="button"
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
              title="Upload Image"
              aria-label="Upload image"
            >
              <Image size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
              title="Upload Document"
            >
              <FileText size={18} />
            </button>
            <button
              type="button"
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
              title="Emoji"
            >
              <Smile size={18} />
            </button>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="text-sm text-gray-500">
              <span className="font-medium">
                {currentPrompt.length}
              </span>
              /4000 characters
            </div>
            <div className="text-sm">
              <span className="font-medium">
                ~{Math.ceil(currentPrompt.length / 4)}
              </span>
              <span className="text-gray-500"> tokens</span>
            </div>
          </div>
        </div>
      </form>

      {/* Advanced Settings Panel */}
      {showSettings && (
        <div className="p-4 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-semibold">Model Parameters</h4>
            <button
              onClick={() => setShowSettings(false)}
              className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded"
            >
              <X size={18} />
            </button>
          </div>
          
          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm font-medium">Temperature: {localTemperature}</span>
                <span className="text-xs text-gray-500">Creativity</span>
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={localTemperature}
                onChange={(e) => setLocalTemperature(parseFloat(e.target.value))}
                className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>Precise (0)</span>
                <span>Balanced (0.7)</span>
                <span>Creative (1)</span>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm font-medium">Max Tokens: {localMaxTokens}</span>
                <span className="text-xs text-gray-500">Response Length</span>
              </div>
              <input
                type="range"
                min="100"
                max="4000"
                step="100"
                value={localMaxTokens}
                onChange={(e) => setLocalMaxTokens(parseInt(e.target.value))}
                className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>Short</span>
                <span>Medium</span>
                <span>Long</span>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm font-medium">Top P: {localTopP}</span>
                <span className="text-xs text-gray-500">Diversity</span>
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={localTopP}
                onChange={(e) => setLocalTopP(parseFloat(e.target.value))}
                className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>Focused</span>
                <span>Balanced</span>
                <span>Diverse</span>
              </div>
            </div>
            
            <button
              onClick={handleSettingChange}
              className="w-full py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:opacity-90 transition-opacity font-medium"
            >
              Apply Settings
            </button>
          </div>
        </div>
      )}
    </div>
  );
}