import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, TrendingUp, DollarSign } from 'lucide-react';
import { AnimatedSection } from './AnimatedSection';

export const Problem: React.FC = () => {
  const stats = [
    { icon: DollarSign, value: '₹15,000 Cr', label: 'Annual Fraud Loss' },
    { icon: TrendingUp, value: '23%', label: 'Annual Growth Rate' },
    { icon: AlertTriangle, value: '40%', label: 'Undetected Cases' }
  ];

  return (
    <section className="py-20 bg-slate-950 relative">
      <div className="container mx-auto px-6">
        <AnimatedSection>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
              The <span className="text-red-400">Crisis</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Insurance fraud through fake medical reports is bleeding the industry dry, 
              with sophisticated document tampering going undetected
            </p>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {stats.map((stat, index) => (
            <AnimatedSection key={index} delay={index * 0.2}>
              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 text-center hover:border-red-400/30 transition-all duration-300"
              >
                <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-8 h-8 text-red-400" />
                </div>
                <div className="text-3xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-gray-400">{stat.label}</div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={0.6}>
          <div className="bg-gradient-to-r from-red-500/10 to-orange-500/10 backdrop-blur-sm border border-red-500/20 rounded-2xl p-8 md:p-12">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">Current Detection Methods Fall Short</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h4 className="text-xl font-semibold text-red-400 mb-4">Manual Review Issues:</h4>
                <ul className="space-y-2 text-gray-300">
                  <li>• Time-consuming and expensive</li>
                  <li>• Human error and bias</li>
                  <li>• Inconsistent evaluation criteria</li>
                  <li>• Limited scalability</li>
                </ul>
              </div>
              <div>
                <h4 className="text-xl font-semibold text-red-400 mb-4">Technology Gaps:</h4>
                <ul className="space-y-2 text-gray-300">
                  <li>• No comprehensive AI analysis</li>
                  <li>• Lack of decentralized verification</li>
                  <li>• No immutable audit trail</li>
                  <li>• Single point of failure</li>
                </ul>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};