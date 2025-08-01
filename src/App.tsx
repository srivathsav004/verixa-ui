import React from 'react';
import { Hero } from './components/Hero';
import { Problem } from './components/Problem';
import { HowItWorks } from './components/HowItWorks';
import { AIVerification } from './components/AIVerification';
import { BlockchainLogic } from './components/BlockchainLogic';
import { TechStack } from './components/TechStack';
import { Impact } from './components/Impact';

function App() {
  return (
    <div className="min-h-screen bg-slate-900 text-white overflow-x-hidden">
      <Hero />
      <Problem />
      <HowItWorks />
      <AIVerification />
      <BlockchainLogic />
      <TechStack />
      <Impact />
      
      {/* Footer */}
      <footer className="py-8 bg-slate-950 border-t border-white/10">
        <div className="container mx-auto px-6 text-center">
          <p className="text-gray-400">
            Verixa © 2025 | The Ledger Never Lies 
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;