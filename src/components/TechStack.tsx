import React from 'react';
import { motion } from 'framer-motion';
import { Database, Cpu, Globe, Shield } from 'lucide-react';
import { AnimatedSection } from './AnimatedSection';

export const TechStack: React.FC = () => {
  const technologies = [
    {
      category: 'Frontend',
      icon: Globe,
      color: 'cyan',
      techs: ['Angular', 'TypeScript', 'Tailwind CSS', 'Framer Motion']
    },
    {
      category: 'AI & ML',
      icon: Cpu,
      color: 'purple',
      techs: ['TensorFlow', 'OpenCV', 'PyTorch', 'Tesseract OCR']
    },
    {
      category: 'Blockchain',
      icon: Shield,
      color: 'blue',
      techs: ['Polygon', 'Solidity', 'Web3.js', 'MetaMask']
    },
    {
      category: 'Backend',
      icon: Database,
      color: 'green',
      techs: ['FastAPI', 'Express', 'SQL Server', 'Redis']
    }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      cyan: 'text-cyan-400 bg-cyan-500/20 border-cyan-500/30 hover:border-cyan-400',
      purple: 'text-purple-400 bg-purple-500/20 border-purple-500/30 hover:border-purple-400',
      blue: 'text-blue-400 bg-blue-500/20 border-blue-500/30 hover:border-blue-400',
      green: 'text-green-400 bg-green-500/20 border-green-500/30 hover:border-green-400',
      orange: 'text-orange-400 bg-orange-500/20 border-orange-500/30 hover:border-orange-400',
      red: 'text-red-400 bg-red-500/20 border-red-500/30 hover:border-red-400'
    };
    return colors[color as keyof typeof colors] || colors.cyan;
  };

  return (
    <section className="py-20 bg-slate-950 relative">
      <div className="container mx-auto px-6">
        <AnimatedSection>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Tech <span className="bg-gradient-to-r from-cyan-400 via-purple-500 to-blue-500 bg-clip-text text-transparent">Stack</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Built with cutting-edge technologies for maximum performance, 
              security, and scalability
            </p>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {technologies.map((tech, index) => (
            <AnimatedSection key={index} delay={index * 0.1}>
              <motion.div
                whileHover={{ scale: 1.02, y: -5 }}
                className={`bg-white/5 backdrop-blur-sm border rounded-2xl p-6 transition-all duration-300 h-full ${getColorClasses(tech.color)}`}
              >
                <div className="flex items-center mb-4">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center mr-4 ${getColorClasses(tech.color)}`}>
                    <tech.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-white">{tech.category}</h3>
                </div>
                
                <div className="space-y-2">
                  {tech.techs.map((techName, techIndex) => (
                    <motion.div
                      key={techIndex}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: techIndex * 0.1 }}
                      className="px-3 py-1 bg-white/5 rounded-full text-gray-300 text-sm inline-block mr-2 mb-2"
                    >
                      {techName}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>

        {/* <AnimatedSection delay={0.6}>
          <div className="bg-gradient-to-r from-purple-500/10 to-cyan-500/10 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-8 md:p-12">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-8 text-center">
              Performance Metrics
            </h3>
            
            <div className="grid md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-cyan-400 mb-2">&lt;3s</div>
                <div className="text-gray-400">Processing Time</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-400 mb-2">99.9%</div>
                <div className="text-gray-400">Uptime</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400 mb-2">1000+</div>
                <div className="text-gray-400">Docs/Hour</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-400 mb-2">95%</div>
                <div className="text-gray-400">Accuracy</div>
              </div>
            </div>
          </div>
        </AnimatedSection> */}
      </div>
    </section>
  );
};