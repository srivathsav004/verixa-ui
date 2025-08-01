import React from 'react';
import { motion } from 'framer-motion';
import { Upload, Brain, Network, Blocks, CheckCircle } from 'lucide-react';
import { AnimatedSection } from './AnimatedSection';

export const HowItWorks: React.FC = () => {
  const steps = [
    {
      icon: Upload,
      title: 'Document Upload',
      description: 'User uploads medical PDF report for verification',
      color: 'cyan'
    },
    {
      icon: Brain,
      title: 'AI Analysis',
      description: 'Multi-layer forensics: ELA, OCR, metadata, medical validation',
      color: 'purple'
    },
    {
      icon: Network,
      title: 'Node Consensus',
      description: '5 independent validator nodes process and score the document',
      color: 'blue'
    },
    {
      icon: Blocks,
      title: 'Blockchain Storage',
      description: 'Consensus result immutably stored on Polygon blockchain',
      color: 'green'
    },
    {
      icon: CheckCircle,
      title: 'Trust Score',
      description: 'Final verification result with detailed breakdown returned',
      color: 'orange'
    }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      cyan: 'text-cyan-400 bg-cyan-500/20 border-cyan-500/30',
      purple: 'text-purple-400 bg-purple-500/20 border-purple-500/30',
      blue: 'text-blue-400 bg-blue-500/20 border-blue-500/30',
      green: 'text-green-400 bg-green-500/20 border-green-500/30',
      orange: 'text-orange-400 bg-orange-500/20 border-orange-500/30'
    };
    return colors[color as keyof typeof colors] || colors.cyan;
  };

  return (
    <section className="py-20 bg-gradient-to-b from-slate-950 to-slate-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.02%22%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2230%22%20r%3D%222%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E')] opacity-50"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <AnimatedSection>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
              How It <span className="bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent">Works</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              A sophisticated pipeline combining AI forensics with decentralized blockchain consensus
            </p>
          </div>
        </AnimatedSection>

        <div className="max-w-6xl mx-auto">
          {steps.map((step, index) => (
            <AnimatedSection key={index} delay={index * 0.2}>
              <div className="flex flex-col lg:flex-row items-center mb-12 lg:mb-16">
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className={`w-20 h-20 rounded-full border-2 ${getColorClasses(step.color)} flex items-center justify-center mb-6 lg:mb-0 lg:mr-8 flex-shrink-0`}
                >
                  <step.icon className="w-10 h-10" />
                </motion.div>

                <div className="flex-1 text-center lg:text-left">
                  <h3 className="text-2xl font-bold text-white mb-3">{step.title}</h3>
                  <p className="text-gray-400 text-lg">{step.description}</p>
                </div>

                {index < steps.length - 1 && (
                  <motion.div
                    initial={{ scaleY: 0 }}
                    whileInView={{ scaleY: 1 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className="hidden lg:block w-px h-20 bg-gradient-to-b from-gray-600 to-transparent mx-8"
                  />
                )}
              </div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={1}>
          <div className="mt-16 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 md:p-12">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-8 text-center">Architecture Flow</h3>
            <div className="flex flex-wrap justify-center items-center gap-4 text-sm md:text-base">
              <div className="px-4 py-2 bg-cyan-500/20 border border-cyan-500/30 rounded-full text-cyan-400">
                Frontend
              </div>
              <div className="text-gray-500">→</div>
              <div className="px-4 py-2 bg-purple-500/20 border border-purple-500/30 rounded-full text-purple-400">
                API Gateway
              </div>
              <div className="text-gray-500">→</div>
              <div className="px-4 py-2 bg-blue-500/20 border border-blue-500/30 rounded-full text-blue-400">
                AI Engine
              </div>
              <div className="text-gray-500">→</div>
              <div className="px-4 py-2 bg-green-500/20 border border-green-500/30 rounded-full text-green-400">
                Validator Nodes
              </div>
              <div className="text-gray-500">→</div>
              <div className="px-4 py-2 bg-orange-500/20 border border-orange-500/30 rounded-full text-orange-400">
                Blockchain
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};