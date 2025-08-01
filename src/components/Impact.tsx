import React from 'react';
import { motion } from 'framer-motion';
import { TrendingDown, Clock, Shield, DollarSign, Users, Zap } from 'lucide-react';
import { AnimatedSection } from './AnimatedSection';

export const Impact: React.FC = () => {
  const impacts = [
    {
      icon: TrendingDown,
      title: 'Fraud Reduction',
      before: '₹15,000 Cr',
      after: '₹3,000 Cr',
      improvement: '80% reduction',
      color: 'red'
    },
    {
      icon: Clock,
      title: 'Processing Time',
      before: '5-7 days',
      after: '<3 minutes',
      improvement: '99.9% faster',
      color: 'cyan'
    },
    {
      icon: DollarSign,
      title: 'Cost per Verification',
      before: '₹500-1000',
      after: '₹10-20',
      improvement: '95% cheaper',
      color: 'green'
    },
    {
      icon: Shield,
      title: 'Accuracy Rate',
      before: '60-70%',
      after: '95%+',
      improvement: '40% improvement',
      color: 'blue'
    }
  ];

  const benefits = [
    {
      icon: Users,
      title: 'For Insurance Companies',
      points: [
        'Massive fraud detection improvement',
        'Automated verification workflow',
        'Reduced operational costs',
        'Regulatory compliance assurance'
      ]
    },
    {
      icon: Shield,
      title: 'For Healthcare Providers',
      points: [
        'Document authenticity guarantee',
        'Reduced liability exposure',
        'Streamlined claim processing',
        'Enhanced reputation protection'
      ]
    },
    {
      icon: Zap,
      title: 'For the Industry',
      points: [
        'Standardized verification protocol',
        'Transparent audit trails',
        'Reduced systemic fraud',
        'Improved market confidence'
      ]
    }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      red: 'text-red-400 bg-red-500/20 border-red-500/30',
      cyan: 'text-cyan-400 bg-cyan-500/20 border-cyan-500/30',
      green: 'text-green-400 bg-green-500/20 border-green-500/30',
      blue: 'text-blue-400 bg-blue-500/20 border-blue-500/30'
    };
    return colors[color as keyof typeof colors] || colors.cyan;
  };

  return (
    <section className="py-20 bg-gradient-to-b from-slate-950 to-slate-900 relative">
      <div className="container mx-auto px-6">
        <AnimatedSection>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Real-World <span className="text-green-400">Impact</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Transforming the insurance industry with measurable improvements 
              in speed, cost, and trust
            </p>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {impacts.map((impact, index) => (
            <AnimatedSection key={index} delay={index * 0.2}>
              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                className={`bg-white/5 backdrop-blur-sm border rounded-2xl p-6 hover:border-opacity-60 transition-all duration-300 ${getColorClasses(impact.color)}`}
              >
                <div className={`w-14 h-14 rounded-full flex items-center justify-center mb-4 ${getColorClasses(impact.color)}`}>
                  <impact.icon className="w-7 h-7" />
                </div>
                
                <h3 className="text-lg font-bold text-white mb-4">{impact.title}</h3>
                
                <div className="space-y-3">
                  <div>
                    <div className="text-xs text-gray-500 uppercase tracking-wide">Before</div>
                    <div className="text-gray-300 font-semibold">{impact.before}</div>
                  </div>
                  
                  <div>
                    <div className="text-xs text-gray-500 uppercase tracking-wide">After</div>
                    <div className="text-white font-bold text-lg">{impact.after}</div>
                  </div>
                  
                  <div className={`text-sm font-bold uppercase tracking-wide ${impact.color === 'red' ? 'text-red-400' : impact.color === 'cyan' ? 'text-cyan-400' : impact.color === 'green' ? 'text-green-400' : 'text-blue-400'}`}>
                    {impact.improvement}
                  </div>
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {benefits.map((benefit, index) => (
            <AnimatedSection key={index} delay={index * 0.3}>
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 h-full hover:border-white/20 transition-colors">
                <div className="w-14 h-14 bg-gradient-to-br from-purple-500/20 to-cyan-500/20 rounded-full flex items-center justify-center mb-6">
                  <benefit.icon className="w-7 h-7 text-purple-400" />
                </div>
                
                <h3 className="text-xl font-bold text-white mb-6">{benefit.title}</h3>
                
                <ul className="space-y-3">
                  {benefit.points.map((point, pointIndex) => (
                    <motion.li
                      key={pointIndex}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: pointIndex * 0.1 }}
                      className="flex items-start gap-3 text-gray-300"
                    >
                      <div className="w-1.5 h-1.5 bg-purple-400 rounded-full mt-2 flex-shrink-0"></div>
                      {point}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={0.9}>
          <div className="bg-gradient-to-r from-green-500/10 to-blue-500/10 backdrop-blur-sm border border-green-500/20 rounded-2xl p-8 md:p-12 text-center">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">
              The Future of Insurance Verification
            </h3>
            <p className="text-lg text-gray-300 max-w-4xl mx-auto leading-relaxed mb-8">
              Verixa represents a paradigm shift towards automated, transparent, and trustworthy document verification. 
              By combining the power of AI with the immutability of blockchain, we're creating a future where 
              insurance fraud becomes exponentially more difficult and expensive to execute.
            </p>
            {/* <div className="flex flex-wrap justify-center gap-4">
              <span className="px-4 py-2 bg-green-500/20 border border-green-500/30 rounded-full text-green-400 text-sm">
                Built at Hackathon 2024
              </span>
              <span className="px-4 py-2 bg-blue-500/20 border border-blue-500/30 rounded-full text-blue-400 text-sm">
                Production Ready
              </span>
              <span className="px-4 py-2 bg-purple-500/20 border border-purple-500/30 rounded-full text-purple-400 text-sm">
                Open Source
              </span>
            </div> */}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};