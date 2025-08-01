import React from 'react';
import { motion } from 'framer-motion';
import { Eye, FileText, Database, Shield, Cpu, Zap } from 'lucide-react';
import { AnimatedSection } from './AnimatedSection';

export const AIVerification: React.FC = () => {
  const aiFeatures = [
    {
      icon: Eye,
      title: 'Error Level Analysis (ELA)',
      description: 'Detects compression artifacts and image manipulation',
      accuracy: '94%'
    },
    {
      icon: FileText,
      title: 'OCR & Text Analysis',
      description: 'Extracts and validates textual content integrity',
      accuracy: '96%'
    },
    {
      icon: Database,
      title: 'Medical Data Validation',
      description: 'Cross-references medical values and terminology',
      accuracy: '92%'
    },
    {
      icon: Shield,
      title: 'Metadata Forensics',
      description: 'Analyzes file creation and modification patterns',
      accuracy: '98%'
    }
  ];

  const nodeProcess = [
    'Document receives unique hash identifier',
    'Parallel processing across 5 validator nodes',
    'Each node runs complete AI pipeline',
    'Individual trust scores generated (0-100)',
    'Smart contract consensus with outlier detection',
    'Final score stored with full audit trail'
  ];

  return (
    <section className="py-20 bg-slate-900 relative">
      <div className="container mx-auto px-6">
        <AnimatedSection>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
              AI & Node <span className="text-cyan-400">Verification</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Advanced machine learning algorithms working in decentralized consensus 
              to ensure maximum accuracy and reliability
            </p>
          </div>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          <AnimatedSection>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
              <div className="flex items-center mb-6">
                <Cpu className="w-8 h-8 text-cyan-400 mr-3" />
                <h3 className="text-2xl font-bold text-white">AI Analysis Engine</h3>
              </div>
              
              <div className="space-y-6">
                {aiFeatures.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="border-l-2 border-cyan-400/30 pl-4 hover:border-cyan-400/60 transition-colors"
                  >
                    <div className="flex items-start gap-3">
                      <feature.icon className="w-6 h-6 text-cyan-400 mt-1 flex-shrink-0" />
                      <div className="flex-1">
                        <h4 className="text-lg font-semibold text-white mb-1">{feature.title}</h4>
                        <p className="text-gray-400 text-sm mb-2">{feature.description}</p>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-gray-500">Accuracy:</span>
                          <span className="text-cyan-400 font-semibold">{feature.accuracy}</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.3}>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
              <div className="flex items-center mb-6">
                <Zap className="w-8 h-8 text-purple-400 mr-3" />
                <h3 className="text-2xl font-bold text-white">Consensus Protocol</h3>
              </div>
              
              <div className="space-y-4">
                {nodeProcess.map((step, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.15 }}
                    className="flex items-start gap-3"
                  >
                    <div className="w-6 h-6 bg-purple-500/20 border border-purple-500/30 rounded-full flex items-center justify-center mt-1 flex-shrink-0">
                      <span className="text-purple-400 text-xs font-bold">{index + 1}</span>
                    </div>
                    <p className="text-gray-300">{step}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>

        <AnimatedSection delay={0.6}>
          <div className="bg-gradient-to-r from-cyan-500/10 to-purple-500/10 backdrop-blur-sm border border-cyan-500/20 rounded-2xl p-8 md:p-12 text-center">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">Trust Score Calculation</h3>
            <div className="max-w-4xl mx-auto">
              <div className="grid md:grid-cols-3 gap-8 mb-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-cyan-400 mb-2">5</div>
                  <div className="text-gray-400">Validator Nodes</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-400 mb-2">4</div>
                  <div className="text-gray-400">AI Analyses</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-400 mb-2">100</div>
                  <div className="text-gray-400">Max Trust Score</div>
                </div>
              </div>
              <p className="text-gray-300 leading-relaxed">
                Each validator node independently processes the document through our comprehensive AI pipeline. 
                The smart contract aggregates scores using weighted averages with outlier detection, 
                ensuring robust consensus even if individual nodes are compromised.
              </p>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};