'use client';

import { useState, useRef, useEffect } from 'react';
import {
  Send,
  Bot,
  User,
  Settings,
  Sparkles,
  ChevronDown,
  Zap,
  Brain,
  Cpu,
  Globe,
  Shield,
  Rocket,
  Star,
  Target,
  Eye,
  Mic,
  Volume2,
  VolumeX,
  MessageSquare,
  Code,
  Image,
  FileText,
  Database,
  Wifi,
  Battery,
  Gauge,
  Timer,
  Play,
  Pause,
  Square,
  RotateCcw,
  RotateCw,
  ZoomIn,
  ZoomOut,
  Maximize,
  Minimize,
  X,
  Check,
  Plus,
  Minus,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Move,
  Copy,
  Scissors,
  Edit,
  Save,
  Trash,
  Archive,
  Folder,
  Camera,
  Video,
  Phone,
  Mail,
  Search,
  Filter,
  ArrowUpDown as Sort,
  Grid,
  List,
  Calendar,
  Clock,
  Activity,
  BarChart3,
  LineChart,
  TrendingUp,
  TrendingDown,
  AlertCircle,
  CheckCircle,
  Info,
  AlertTriangle,
  HelpCircle,
  Loader,
  Loader2,
  RefreshCw,
  Download,
  Upload,
  Share,
  Bookmark,
  Heart,
  ThumbsUp,
  ThumbsDown,
  Smile,
  Frown,
  Meh,
  Laugh,
  Angry,
  Meh as Surprised,
  Eye as Wink,
  Smile as Tongue,
  Frown as Cool,
  Glasses as Nerd,
  Ghost,
  Skull as Devil,
  Zap as Alien,
  Bot as Robot,
  Cat,
  Dog,
  Fish,
  Bird,
  Trees as Tree,
  Flower,
  Sun,
  Moon,
  Cloud,
  CloudRain as Rain,
  Snowflake as Snow,
  Wind,
  Flame as Fire,
  Droplets as Water,
  Earth,
  Zap as Lightning,
  Snowflake as Ice,
  Skull as Poison,
  Brain as Psychic,
  Sword as Fighting,
  Circle as Normal,
  Plane as Flying,
  Bug,
  Mountain as Rock,
  MapPin as Ground,
  Shield as Steel,
  Sparkles as Fairy,
  Crown as Dragon,
  Moon as Dark,
} from 'lucide-react';
import { useAIStore } from '@/store/aiStore';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence, useMotionValue, useTransform, useSpring } from 'framer-motion';

// Quantum Holographic Message Bubble
const QuantumMessageBubble = ({
  message,
  isUser,
  index
}: {
  message: any;
  isUser: boolean;
  index: number;
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [showActions, setShowActions] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.9, rotateX: -10 }}
      animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
      exit={{ opacity: 0, y: -20, scale: 0.9, rotateX: 10 }}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
        type: "spring",
        stiffness: 100
      }}
      className={cn(
        'flex space-x-4 group',
        isUser ? 'justify-end' : 'justify-start'
      )}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      {!isUser && (
        <div className="relative">
          {/* Quantum AI Avatar */}
          <motion.div
            className="w-12 h-12 bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-cyan-500/50 relative overflow-hidden"
            animate={{
              boxShadow: [
                '0 0 20px rgba(34, 211, 238, 0.5)',
                '0 0 40px rgba(147, 51, 234, 0.5)',
                '0 0 20px rgba(34, 211, 238, 0.5)',
              ],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            {/* Neural Network Animation */}
            <motion.div
              className="absolute inset-0"
              animate={{
                background: [
                  'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.3) 0%, transparent 50%)',
                  'radial-gradient(circle at 70% 70%, rgba(255,255,255,0.3) 0%, transparent 50%)',
                  'radial-gradient(circle at 30% 70%, rgba(255,255,255,0.3) 0%, transparent 50%)',
                  'radial-gradient(circle at 70% 30%, rgba(255,255,255,0.3) 0%, transparent 50%)',
                ],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
            <Brain size={20} className="text-white relative z-10" />

            {/* Energy Rings */}
            <motion.div
              className="absolute inset-0 border-2 border-cyan-400/50 rounded-2xl"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.5, 0, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </motion.div>

          {/* Status Indicator */}
          <motion.div
            className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-400 border-2 border-black rounded-full flex items-center justify-center"
            animate={{
              scale: [1, 1.2, 1],
              boxShadow: [
                '0 0 0 0 rgba(52, 211, 153, 0.7)',
                '0 0 0 4px rgba(52, 211, 153, 0)',
                '0 0 0 0 rgba(52, 211, 153, 0)',
              ],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <div className="w-2 h-2 bg-white rounded-full" />
          </motion.div>
        </div>
      )}

      <div className="relative max-w-2xl">
        {/* Holographic Message Bubble */}
        <motion.div
          className={cn(
            'relative px-6 py-4 rounded-3xl shadow-2xl overflow-hidden',
            isUser
              ? 'bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 text-white shadow-blue-500/50'
              : 'bg-black/20 backdrop-blur-2xl border border-white/10 text-white shadow-black/20'
          )}
          animate={isHovered ? {
            scale: 1.02,
            boxShadow: isUser
              ? '0 25px 50px -12px rgba(59, 130, 246, 0.5)'
              : '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
          } : {}}
          transition={{ duration: 0.3 }}
        >
          {/* Holographic Background Effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -skew-x-12 animate-pulse" />

          {/* Quantum Grid Overlay */}
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `
                linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
              `,
              backgroundSize: '10px 10px',
              animation: 'gridMove 10s linear infinite',
            }}
          />

          {/* Message Content */}
          <div className="relative z-10">
            <p className="text-sm leading-relaxed whitespace-pre-wrap font-medium">
              {message.content}
            </p>

            {/* Message Metadata */}
            <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/10">
              <div className="flex items-center space-x-3">
                {message.timestamp && (
                  <span className={cn(
                    'text-xs opacity-70',
                    isUser ? 'text-blue-100' : 'text-gray-300'
                  )}>
                    {new Date(message.timestamp).toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </span>
                )}

                {/* Confidence Score for AI Messages */}
                {!isUser && (
                  <div className="flex items-center space-x-1">
                    <Target size={10} className="text-cyan-400" />
                    <span className="text-xs text-cyan-400 font-semibold">98.7%</span>
                  </div>
                )}
              </div>

              {/* Message Actions */}
              <AnimatePresence>
                {isHovered && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="flex space-x-1"
                  >
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="p-1 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
                    >
                      <Copy size={12} className="text-white/70" />
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="p-1 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
                    >
                      <ThumbsUp size={12} className="text-white/70" />
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="p-1 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
                    >
                      <ThumbsDown size={12} className="text-white/70" />
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Energy Pulse Effect */}
          <motion.div
            className="absolute inset-0 border border-cyan-400/30 rounded-3xl"
            animate={{
              scale: [1, 1.05, 1],
              opacity: [0, 0.5, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
              delay: index * 0.5,
            }}
          />
        </motion.div>

        {/* Typing Indicator for AI */}
        {!isUser && message.isTyping && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center space-x-2 mt-2 ml-16"
          >
            <div className="flex space-x-1">
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="w-2 h-2 bg-cyan-400 rounded-full"
                  animate={{
                    scale: [0.5, 1, 0.5],
                    opacity: [0.3, 1, 0.3],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    delay: i * 0.2,
                    ease: "easeInOut",
                  }}
                />
              ))}
            </div>
            <span className="text-xs text-cyan-400 font-medium">Quantum processing...</span>
          </motion.div>
        )}
      </div>

      {isUser && (
        <div className="relative">
          {/* User Avatar with Quantum Effects */}
          <motion.div
            className="w-12 h-12 bg-gradient-to-br from-gray-600 to-gray-800 rounded-2xl flex items-center justify-center shadow-2xl shadow-gray-500/50 relative overflow-hidden"
            animate={{
              boxShadow: [
                '0 0 20px rgba(107, 114, 128, 0.3)',
                '0 0 30px rgba(75, 85, 99, 0.3)',
                '0 0 20px rgba(107, 114, 128, 0.3)',
              ],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <User size={20} className="text-white" />
          </motion.div>

          {/* User Status */}
          <motion.div
            className="absolute -bottom-1 -right-1 w-4 h-4 bg-blue-400 border-2 border-black rounded-full flex items-center justify-center"
            animate={{
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <div className="w-2 h-2 bg-white rounded-full" />
          </motion.div>
        </div>
      )}
    </motion.div>
  );
};

// Quantum Input Field
const QuantumInput = ({
  value,
  onChange,
  onSubmit,
  isStreaming,
  placeholder = "Communicate with quantum AI..."
}: {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  isStreaming: boolean;
  placeholder?: string;
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [showVoice, setShowVoice] = useState(false);

  return (
    <motion.div
      className="relative"
      animate={isFocused ? { scale: 1.02 } : { scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      {/* Holographic Input Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-gray-900/10 to-black/20 backdrop-blur-2xl border border-white/10 rounded-3xl shadow-2xl" />

      {/* Quantum Grid Background */}
      <div
        className="absolute inset-0 opacity-5 rounded-3xl"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '15px 15px',
        }}
      />

      <div className="relative flex items-center space-x-4 p-4">
        {/* Voice Input Button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setShowVoice(!showVoice)}
          className={`p-3 rounded-2xl transition-all duration-300 ${
            showVoice
              ? 'bg-red-500/20 border border-red-500/30 shadow-red-500/20'
              : 'bg-white/5 border border-white/10 hover:bg-white/10'
          }`}
        >
          <Mic className={`w-5 h-5 ${showVoice ? 'text-red-400' : 'text-gray-400'}`} />
        </motion.button>

        {/* Main Input Field */}
        <div className="flex-1 relative">
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={placeholder}
            className="w-full bg-transparent border-none outline-none text-white placeholder-gray-400 text-sm font-medium"
            disabled={isStreaming}
          />

          {/* Quantum Cursor Effect */}
          {isFocused && !value && (
            <motion.div
              className="absolute left-0 top-1/2 transform -translate-y-1/2 w-0.5 h-5 bg-cyan-400"
              animate={{
                opacity: [1, 0, 1],
                scaleY: [1, 1.2, 1],
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          )}

          {/* AI Suggestions */}
          {value && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute top-full left-0 mt-2 p-2 bg-black/80 backdrop-blur-xl border border-white/10 rounded-xl text-xs text-gray-300 max-w-xs"
            >
              <div className="flex items-center space-x-2">
                <Sparkles size={12} className="text-purple-400" />
                <span>AI suggests: &quot;{value} analysis&quot;</span>
              </div>
            </motion.div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center space-x-2">
          {/* Attachment Button */}
          <motion.button
            whileHover={{ scale: 1.1, rotate: 5 }}
            whileTap={{ scale: 0.9 }}
            className="p-3 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300"
          >
            <Plus className="w-5 h-5 text-gray-400" />
          </motion.button>

          {/* Send Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onSubmit}
            disabled={!value.trim() || isStreaming}
            className={`p-3 rounded-2xl shadow-lg transition-all duration-300 ${
              value.trim() && !isStreaming
                ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-cyan-500/50 hover:shadow-cyan-500/75'
                : 'bg-gray-600/50 text-gray-500 cursor-not-allowed'
            }`}
          >
            {isStreaming ? (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              >
                <Loader2 size={18} />
              </motion.div>
            ) : (
              <Send size={18} />
            )}
          </motion.button>
        </div>
      </div>

      {/* Energy Border Animation */}
      <motion.div
        className="absolute inset-0 border border-cyan-400/20 rounded-3xl pointer-events-none"
        animate={{
          boxShadow: [
            'inset 0 0 20px rgba(34, 211, 238, 0.1)',
            'inset 0 0 40px rgba(34, 211, 238, 0.2)',
            'inset 0 0 20px rgba(34, 211, 238, 0.1)',
          ],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </motion.div>
  );
};

export default function AIChatPanel() {
  const {
    messages,
    currentPrompt,
    setCurrentPrompt,
    sendPrompt,
    isStreaming,
    selectedModel,
    models,
    setSelectedModel,
  } = useAIStore();

  const [showSettings, setShowSettings] = useState(false);
  const [activeTab, setActiveTab] = useState('chat');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async () => {
    if (!currentPrompt.trim() || isStreaming) return;
    await sendPrompt();
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const tabs = [
    { id: 'chat', name: 'Quantum Chat', icon: MessageSquare },
    { id: 'code', name: 'Code Assistant', icon: Code },
    { id: 'analyze', name: 'Data Analysis', icon: BarChart3 },
    { id: 'vision', name: 'Visual AI', icon: Eye },
  ];

  return (
    <div className="flex flex-col h-[600px] bg-black/20 backdrop-blur-2xl border border-white/10 rounded-3xl shadow-2xl overflow-hidden relative">
      {/* Quantum Background Effects */}
      <div className="absolute inset-0">
        {/* Animated Grid */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
            `,
            backgroundSize: '20px 20px',
            animation: 'gridMove 20s linear infinite',
          }}
        />

        {/* Floating Energy Orbs */}
        <motion.div
          className="absolute top-10 left-10 w-20 h-20 bg-cyan-500/10 rounded-full blur-xl"
          animate={{
            x: [0, 50, 0],
            y: [0, -30, 0],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-10 right-10 w-16 h-16 bg-purple-500/10 rounded-full blur-xl"
          animate={{
            x: [0, -40, 0],
            y: [0, 20, 0],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
        />
      </div>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 flex items-center justify-between p-6 border-b border-white/10 bg-gradient-to-r from-black/20 to-gray-900/10 backdrop-blur-xl"
      >
        <div className="flex items-center space-x-4">
          {/* Quantum AI Avatar */}
          <motion.div
            className="relative"
            animate={{
              rotate: [0, 5, -5, 0],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-cyan-500/50 relative overflow-hidden">
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                animate={{
                  x: ['-100%', '100%'],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              <Brain size={22} className="text-white relative z-10" />
            </div>

            {/* Quantum Rings */}
            <motion.div
              className="absolute inset-0 border-2 border-cyan-400/30 rounded-2xl"
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.5, 0, 0.5],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </motion.div>

          <div>
            <h3 className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Quantum AI Assistant
            </h3>
            <div className="flex items-center space-x-2">
              <div className="flex items-center space-x-1">
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-2 h-2 bg-emerald-400 rounded-full"
                />
                <span className="text-xs text-emerald-400 font-semibold">Online</span>
              </div>
              <span className="text-xs text-gray-400">•</span>
              <span className="text-xs text-gray-400">
                {selectedModel?.name || 'Quantum Model'}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          {/* Tab Navigation */}
          <div className="flex bg-white/5 border border-white/10 rounded-xl p-1">
            {tabs.map((tab) => (
              <motion.button
                key={tab.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-2 rounded-lg text-xs font-medium transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <tab.icon size={14} className="inline mr-1" />
                {tab.name}
              </motion.button>
            ))}
          </div>

          <motion.button
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setShowSettings(!showSettings)}
            className="p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300"
          >
            <Settings size={18} className="text-gray-400" />
          </motion.button>
        </div>
      </motion.div>

      {/* Settings Panel */}
      <AnimatePresence>
        {showSettings && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="relative z-10 border-b border-white/10 bg-gradient-to-r from-black/30 to-gray-900/20 backdrop-blur-xl overflow-hidden"
          >
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Model Selection */}
                <div>
                  <label className="block text-sm font-bold text-white mb-3">
                    Quantum Model
                  </label>
                  <div className="relative">
                    <select
                      value={selectedModel?.id || ''}
                      onChange={(e) => {
                        const model = models.find(m => m.id === e.target.value);
                        if (model) setSelectedModel(model);
                      }}
                      className="w-full appearance-none bg-black/20 backdrop-blur-sm border border-white/10 rounded-xl px-4 py-3 pr-10 text-sm font-medium text-white focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500/50 focus:outline-none transition-all duration-300"
                    >
                      {models.map((model) => (
                        <option key={model.id} value={model.id} className="bg-gray-900 text-white">
                          {model.name} - {model.provider}
                        </option>
                      ))}
                    </select>
                    <ChevronDown size={16} className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
                  </div>
                </div>

                {/* Model Stats */}
                {selectedModel && (
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/5 border border-white/10 rounded-xl p-4">
                      <div className="flex items-center space-x-2 mb-2">
                        <Zap size={14} className="text-amber-400" />
                        <span className="text-xs font-medium text-gray-300">Cost</span>
                      </div>
                      <p className="text-lg font-bold text-white">
                        ${selectedModel.costPerToken}
                      </p>
                      <p className="text-xs text-gray-400">per token</p>
                    </div>
                    <div className="bg-white/5 border border-white/10 rounded-xl p-4">
                      <div className="flex items-center space-x-2 mb-2">
                        <Database size={14} className="text-purple-400" />
                        <span className="text-xs font-medium text-gray-300">Context</span>
                      </div>
                      <p className="text-lg font-bold text-white">
                        {(selectedModel.maxTokens / 1000).toFixed(1)}K
                      </p>
                      <p className="text-xs text-gray-400">tokens</p>
                    </div>
                  </div>
                )}

                {/* Advanced Settings */}
                <div className="md:col-span-2">
                  <h4 className="text-sm font-bold text-white mb-3">Quantum Settings</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center justify-between p-3 bg-white/5 border border-white/10 rounded-xl">
                      <span className="text-sm text-gray-300">Temperature</span>
                      <span className="text-sm font-bold text-cyan-400">0.7</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-white/5 border border-white/10 rounded-xl">
                      <span className="text-sm text-gray-300">Creativity</span>
                      <span className="text-sm font-bold text-purple-400">High</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 relative z-10">
        {messages.length === 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center py-12"
          >
            <motion.div
              animate={{
                rotate: [0, 10, -10, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="w-20 h-20 bg-gradient-to-br from-cyan-400/20 to-purple-600/20 rounded-3xl flex items-center justify-center mx-auto mb-6 border border-white/10"
            >
              <Brain size={36} className="text-cyan-400" />
            </motion.div>
            <h3 className="text-2xl font-bold text-white mb-3">Welcome to Quantum AI</h3>
            <p className="text-gray-400 max-w-md mx-auto leading-relaxed">
              Experience the future of AI interaction with quantum-powered conversations,
              real-time insights, and advanced neural processing.
            </p>

            {/* Quick Actions */}
            <div className="flex flex-wrap justify-center gap-3 mt-6">
              {[
                'Analyze my data',
                'Generate code',
                'Explain quantum physics',
                'Create visualizations'
              ].map((suggestion, index) => (
                <motion.button
                  key={suggestion}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setCurrentPrompt(suggestion)}
                  className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-gray-300 hover:text-white hover:bg-white/10 transition-all duration-300"
                >
                  {suggestion}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}

        <AnimatePresence>
          {messages.map((message, index) => (
            <QuantumMessageBubble
              key={message.id || index}
              message={message}
              isUser={message.role === 'user'}
              index={index}
            />
          ))}
        </AnimatePresence>

        {isStreaming && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex space-x-4"
          >
            <div className="relative">
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-cyan-500/50">
                <Brain size={20} className="text-white" />
              </div>
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-400 border-2 border-black rounded-full flex items-center justify-center">
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="w-2 h-2 bg-white rounded-full"
                />
              </div>
            </div>
            <div className="bg-black/20 backdrop-blur-xl border border-white/10 px-6 py-4 rounded-3xl shadow-xl">
              <div className="flex items-center space-x-3">
                <div className="flex space-x-1">
                  {[0, 1, 2, 3].map((i) => (
                    <motion.div
                      key={i}
                      className="w-2 h-2 bg-cyan-400 rounded-full"
                      animate={{
                        scale: [0.5, 1.5, 0.5],
                        opacity: [0.3, 1, 0.3],
                      }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        delay: i * 0.1,
                        ease: "easeInOut",
                      }}
                    />
                  ))}
                </div>
                <div>
                  <p className="text-sm text-cyan-400 font-semibold">Quantum Processing Active</p>
                  <p className="text-xs text-gray-400">Analyzing neural pathways...</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="relative z-10 p-6 border-t border-white/10 bg-gradient-to-r from-black/20 to-gray-900/10 backdrop-blur-xl"
      >
        <QuantumInput
          value={currentPrompt}
          onChange={setCurrentPrompt}
          onSubmit={handleSubmit}
          isStreaming={isStreaming}
          placeholder="Communicate with quantum AI..."
        />
      </motion.div>
    </div>
  );
}