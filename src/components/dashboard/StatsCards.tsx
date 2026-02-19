'use client';

import { useState, useEffect, useRef } from 'react';
import {
  Users,
  Zap,
  CreditCard,
  TrendingUp,
  ArrowUpIcon,
  ArrowDownIcon,
  Activity,
  Brain,
  Cpu,
  Database,
  Globe,
  Shield,
  Rocket,
  Star,
  Sparkles,
  Target,
  Eye,
  BarChart3,
  LineChart,
  Activity as ActivityIcon,
  Server,
  Wifi,
  Battery,
  Gauge,
  Timer,
  Zap as Lightning,
  Flame,
  Wind,
  Waves,
  Snowflake,
  Sun,
  Moon,
  Cloud,
  Rainbow,
  Gem,
  Crown,
  Diamond,
  Trophy,
  Award,
  Medal,
} from 'lucide-react';
import { useDashboardStore } from '@/store/dashboardStore';
import { motion, useMotionValue, useTransform, useSpring, AnimatePresence } from 'framer-motion';

// Advanced Holographic Card Component
const HolographicCard = ({
  children,
  className = '',
  glowColor = 'blue',
  depth = 15,
  particleCount = 20,
  ...props
}: {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
  depth?: number;
  particleCount?: number;
  [key: string]: any;
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useTransform(mouseY, [-0.5, 0.5], [depth, -depth]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], [-depth, depth]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    mouseX.set((e.clientX - centerX) / rect.width);
    mouseY.set((e.clientY - centerY) / rect.height);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  // Generate floating particles
  const particles = Array.from({ length: particleCount }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 3 + 1,
    speed: Math.random() * 2 + 0.5,
    opacity: Math.random() * 0.5 + 0.2,
  }));

  return (
    <motion.div
      ref={cardRef}
      className={`relative overflow-hidden ${className}`}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={{ scale: 1.03 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      {...props}
    >
      {/* Holographic Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/20 via-gray-900/10 to-black/20 backdrop-blur-2xl border border-white/10 rounded-3xl shadow-2xl">
        {/* Animated grid overlay */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
            `,
            backgroundSize: '20px 20px',
            animation: 'gridMove 20s linear infinite',
          }}
        />

        {/* Floating particles */}
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            className={`absolute w-1 h-1 bg-${glowColor}-400 rounded-full`}
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              opacity: particle.opacity,
            }}
            animate={{
              y: [0, -20, 0],
              x: [0, Math.random() * 10 - 5, 0],
              opacity: [particle.opacity, particle.opacity * 1.5, particle.opacity],
            }}
            transition={{
              duration: particle.speed * 3,
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 2,
            }}
          />
        ))}

        {/* Energy waves */}
        <motion.div
          className={`absolute inset-0 bg-gradient-to-r from-${glowColor}-500/5 to-transparent rounded-3xl`}
          animate={{
            scale: [1, 1.05, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Holographic sheen */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12"
          animate={{
            x: ['-100%', '200%'],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
            repeatDelay: 2,
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </motion.div>
  );
};

// Quantum Data Visualizer
const QuantumVisualizer = ({ value, maxValue, color = 'blue' }: { value: number; maxValue: number; color?: string }) => {
  const percentage = (value / maxValue) * 100;

  return (
    <div className="relative w-full h-2 bg-white/10 rounded-full overflow-hidden">
      {/* Background energy field */}
      <motion.div
        className={`absolute inset-0 bg-gradient-to-r from-${color}-500/20 to-${color}-600/20 rounded-full`}
        animate={{
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Progress bar */}
      <motion.div
        className={`h-full bg-gradient-to-r from-${color}-400 to-${color}-500 rounded-full relative overflow-hidden`}
        initial={{ width: 0 }}
        animate={{ width: `${percentage}%` }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        {/* Animated particles along the bar */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent"
          animate={{
            x: ['-100%', '100%'],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut",
            repeatDelay: 0.5,
          }}
        />

        {/* Quantum dots */}
        {Array.from({ length: 5 }, (_, i) => (
          <motion.div
            key={i}
            className={`absolute w-1 h-1 bg-white rounded-full`}
            style={{ left: `${(i + 1) * 20}%` }}
            animate={{
              scale: [0, 1, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i * 0.2,
              ease: "easeInOut",
            }}
          />
        ))}
      </motion.div>
    </div>
  );
};

// AI Prediction Indicator
const AIPredictionIndicator = ({ prediction, confidence }: { prediction: string; confidence: number }) => {
  const [showPrediction, setShowPrediction] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowPrediction(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {showPrediction && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 10 }}
          className="absolute -top-2 -right-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs px-2 py-1 rounded-full font-bold shadow-lg"
        >
          {prediction}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default function StatsCards() {
  const { totalUsers, totalRequests, activeSessions, revenue, simulateRealTimeUpdate } = useDashboardStore();

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      simulateRealTimeUpdate();
    }, 3000);

    return () => clearInterval(interval);
  }, [simulateRealTimeUpdate]);

  const stats = [
    {
      title: 'Quantum Users',
      value: totalUsers.toLocaleString(),
      change: '+12.5%',
      changeType: 'positive' as const,
      icon: Users,
      gradient: 'from-cyan-400 to-blue-500',
      glowColor: 'cyan',
      description: 'Active quantum-entangled users',
      prediction: '↗️',
      confidence: 94,
      quantumMetric: 'Entanglement Strength',
      quantumValue: 87,
      particles: 25,
      specialIcon: Brain,
    },
    {
      title: 'Neural Requests',
      value: totalRequests.toLocaleString(),
      change: '+23.1%',
      changeType: 'positive' as const,
      icon: Zap,
      gradient: 'from-purple-400 to-pink-500',
      glowColor: 'purple',
      description: 'AI neural network calls',
      prediction: '⚡',
      confidence: 89,
      quantumMetric: 'Synaptic Activity',
      quantumValue: 92,
      particles: 30,
      specialIcon: Cpu,
    },
    {
      title: 'Active Dimensions',
      value: activeSessions.toLocaleString(),
      change: '+5.2%',
      changeType: 'positive' as const,
      icon: Activity,
      gradient: 'from-emerald-400 to-teal-500',
      glowColor: 'emerald',
      description: 'Multi-dimensional sessions',
      prediction: '🌟',
      confidence: 76,
      quantumMetric: 'Dimensional Stability',
      quantumValue: 78,
      particles: 20,
      specialIcon: Globe,
    },
    {
      title: 'Quantum Revenue',
      value: `$${revenue.toLocaleString()}`,
      change: '+18.7%',
      changeType: 'positive' as const,
      icon: CreditCard,
      gradient: 'from-amber-400 to-orange-500',
      glowColor: 'amber',
      description: 'Quantum-secured transactions',
      prediction: '💎',
      confidence: 91,
      quantumMetric: 'Quantum Security',
      quantumValue: 96,
      particles: 22,
      specialIcon: Shield,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        const SpecialIcon = stat.specialIcon;
        const TrendIcon = stat.changeType === 'positive' ? ArrowUpIcon : ArrowDownIcon;

        return (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 50, rotateX: -15 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{
              duration: 0.8,
              delay: index * 0.15,
              type: "spring",
              stiffness: 100,
              damping: 20
            }}
            className="group relative"
          >
            <HolographicCard
              glowColor={stat.glowColor}
              particleCount={stat.particles}
              className="h-full"
            >
              <div className="p-6 h-full flex flex-col">
                {/* Header with AI Prediction */}
                <div className="flex items-start justify-between mb-4 relative">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <motion.p
                        className="text-sm font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent"
                        animate={{
                          backgroundPosition: ['0%', '100%'],
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                        style={{ backgroundSize: '200%' }}
                      >
                        {stat.title}
                      </motion.p>
                      <AIPredictionIndicator prediction={stat.prediction} confidence={stat.confidence} />
                    </div>
                    <p className="text-xs text-gray-400">{stat.description}</p>
                  </div>

                  {/* Dual Icon System */}
                  <div className="flex space-x-2">
                    <motion.div
                      whileHover={{ rotate: 360, scale: 1.2 }}
                      transition={{ duration: 0.6 }}
                      className={`p-2 rounded-xl bg-gradient-to-br ${stat.gradient} shadow-lg`}
                    >
                      <Icon size={16} className="text-white" />
                    </motion.div>
                    <motion.div
                      animate={{
                        rotate: [0, 5, -5, 0],
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="p-2 rounded-xl bg-white/10 border border-white/20"
                    >
                      <SpecialIcon size={16} className={`text-${stat.glowColor}-400`} />
                    </motion.div>
                  </div>
                </div>

                {/* Main Value with Quantum Effects */}
                <motion.div
                  className="mb-4"
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.15 + 0.3 }}
                >
                  <div className="flex items-baseline space-x-2">
                    <motion.p
                      className={`text-4xl font-black bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent`}
                      animate={{
                        textShadow: [
                          '0 0 10px rgba(255,255,255,0.5)',
                          '0 0 20px rgba(255,255,255,0.8)',
                          '0 0 10px rgba(255,255,255,0.5)',
                        ],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    >
                      {stat.value}
                    </motion.p>
                    <motion.div
                      animate={{
                        scale: [1, 1.1, 1],
                        rotate: [0, 180, 360],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: index * 0.5,
                      }}
                      className={`text-lg ${stat.changeType === 'positive' ? 'text-emerald-400' : 'text-red-400'}`}
                    >
                      {stat.prediction}
                    </motion.div>
                  </div>
                </motion.div>

                {/* Trend with Advanced Animation */}
                <div className="flex items-center justify-between mb-4">
                  <motion.div
                    className="flex items-center space-x-2"
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: index * 0.15 + 0.5 }}
                  >
                    <motion.div
                      animate={{
                        rotate: stat.changeType === 'positive' ? [0, 10, 0] : [0, -10, 0],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    >
                      <TrendIcon size={14} className={stat.changeType === 'positive' ? 'text-emerald-400' : 'text-red-400'} />
                    </motion.div>
                    <span className={`text-sm font-bold ${stat.changeType === 'positive' ? 'text-emerald-400' : 'text-red-400'}`}>
                      {stat.change}
                    </span>
                    <span className="text-xs text-gray-400">quantum growth</span>
                  </motion.div>

                  {/* Confidence Score */}
                  <div className="text-right">
                    <div className="text-xs text-gray-400">AI Confidence</div>
                    <div className="text-sm font-bold text-white">{stat.confidence}%</div>
                  </div>
                </div>

                {/* Quantum Metrics */}
                <div className="flex-1 flex flex-col justify-end">
                  <div className="mb-2">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-xs text-gray-400">{stat.quantumMetric}</span>
                      <span className="text-xs font-bold text-white">{stat.quantumValue}%</span>
                    </div>
                    <QuantumVisualizer value={stat.quantumValue} maxValue={100} color={stat.glowColor} />
                  </div>

                  {/* Neural Activity Indicator */}
                  <div className="flex items-center justify-center space-x-1 mt-2">
                    {Array.from({ length: 5 }, (_, i) => (
                      <motion.div
                        key={i}
                        className={`w-1 h-1 rounded-full bg-${stat.glowColor}-400`}
                        animate={{
                          scale: [0.5, 1, 0.5],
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
                </div>
              </div>
            </HolographicCard>
          </motion.div>
        );
      })}
    </div>
  );
}