import React from 'react';
import { motion } from 'framer-motion';
import { Blocks, Lock, Globe, Activity } from 'lucide-react';
import { AnimatedSection } from './AnimatedSection';

export const BlockchainLogic: React.FC = () => {
  const blockchainFeatures = [
    {
      icon: Lock,
      title: 'Immutable Records',
      description: 'Once verified, results cannot be altered or deleted',
      benefit: 'Complete audit trail integrity'
    },
    {
      icon: Globe,
      title: 'Decentralized Network',
      description: 'No single point of failure or control',
      benefit: 'Enhanced security and reliability'
    },
    {
      icon: Activity,
      title: 'Real-time Verification',
      description: 'Instant blockchain confirmation of authenticity',
      benefit: 'Immediate trust validation'
    },
    {
      icon: Blocks,
      title: 'Smart Contracts',
      description: 'Automated consensus and scoring logic',
      benefit: 'Transparent, consistent processing'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-slate-900 to-slate-950 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0">
        <motion.div
          animate={{ 
            backgroundPosition: ['0% 0%', '100% 100%'],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="w-full h-full opacity-10"
          style={{
            backgroundImage: 'linear-gradient(45deg, transparent 30%, rgba(59, 130, 246, 0.1) 30%, rgba(59, 130, 246, 0.1) 70%, transparent 70%)',
            backgroundSize: '60px 60px'
          }}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <AnimatedSection>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Blockchain <span className="text-blue-400">Logic</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Leveraging Polygon's fast, low-cost infrastructure for transparent, 
              immutable verification records
            </p>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {blockchainFeatures.map((feature, index) => (
            <AnimatedSection key={index} delay={index * 0.2}>
              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:border-blue-400/30 transition-all duration-300 h-full"
              >
                <div className="w-14 h-14 bg-blue-500/20 rounded-full flex items-center justify-center mb-4">
                  <feature.icon className="w-7 h-7 text-blue-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-gray-400 text-sm mb-4">{feature.description}</p>
                <div className="text-blue-400 text-xs font-semibold uppercase tracking-wide">
                  {feature.benefit}
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={0.8}>
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 md:p-12">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-8 text-center">
              Smart Contract Architecture
            </h3>
            
            <div className="grid lg:grid-cols-2 gap-12">
              <div>
                <h4 className="text-xl font-semibold text-blue-400 mb-6">Consensus Logic</h4>
                <div className="space-y-4">
                  <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
                    <div className="font-mono text-sm text-blue-300 mb-2">calculateConsensus()</div>
                    <ul className="text-gray-400 text-sm space-y-1">
                      <li>• Collect scores from 5 validator nodes</li>
                      <li>• Apply outlier detection algorithm</li>
                      <li>• Calculate weighted average</li>
                      <li>• Generate final trust score (0-100)</li>
                    </ul>
                  </div>
                  
                  <div className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-4">
                    <div className="font-mono text-sm text-purple-300 mb-2">storeVerification()</div>
                    <ul className="text-gray-400 text-sm space-y-1">
                      <li>• Document hash + timestamp</li>
                      <li>• Node scores and metadata</li>
                      <li>• Final consensus result</li>
                      <li>• Immutable audit trail</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-xl font-semibold text-green-400 mb-6">Why Polygon?</h4>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-green-500/20 rounded-full flex items-center justify-center">
                      <span className="text-green-400 text-xs font-bold">⚡</span>
                    </div>
                    <div>
                      <div className="text-white font-semibold">Fast Transactions</div>
                      <div className="text-gray-400 text-sm">~2 second block times</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-green-500/20 rounded-full flex items-center justify-center">
                      <span className="text-green-400 text-xs font-bold">💰</span>
                    </div>
                    <div>
                      <div className="text-white font-semibold">Low Costs</div>
                      <div className="text-gray-400 text-sm">Fraction of Ethereum gas fees</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-green-500/20 rounded-full flex items-center justify-center">
                      <span className="text-green-400 text-xs font-bold">🌍</span>
                    </div>
                    <div>
                      <div className="text-white font-semibold">Ethereum Compatible</div>
                      <div className="text-gray-400 text-sm">Easy integration and tooling</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-green-500/20 rounded-full flex items-center justify-center">
                      <span className="text-green-400 text-xs font-bold">🛡️</span>
                    </div>
                    <div>
                      <div className="text-white font-semibold">Proven Security</div>
                      <div className="text-gray-400 text-sm">Battle-tested infrastructure</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};