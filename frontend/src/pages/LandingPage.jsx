import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Sparkles, Activity, ShieldCheck, ArrowRight } from 'lucide-react';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Decorative background blobs */}
      <div className="absolute top-0 left-[-10%] w-96 h-96 bg-primary/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
      <div className="absolute top-0 right-[-10%] w-96 h-96 bg-accent/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>

      <nav className="relative z-10 flex items-center justify-between px-8 py-6 glass sticky top-0">
        <div className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent-foreground">DermaAI</div>
        <div className="space-x-6">
          <Link to="/login" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">Login</Link>
          <Link to="/questionnaire" className="px-5 py-2.5 rounded-full bg-foreground text-background text-sm font-medium hover:bg-foreground/90 transition-all shadow-md">
            Start Analysis
          </Link>
        </div>
      </nav>

      <main className="relative z-10 px-8 max-w-7xl mx-auto mt-20 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary mb-6 text-sm font-medium">
            <Sparkles size={16} /> AI-Powered Skincare Analysis
          </span>
          <h1 className="text-6xl md:text-7xl font-extrabold tracking-tight text-foreground mb-6 leading-tight">
            Discover Your Perfect <br/> 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent-foreground">Routine</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            Upload a selfie, answer a few questions, and let our advanced AI formulate a personalized clinical-grade skincare regimen just for you.
          </p>
          
          <div className="flex items-center justify-center gap-4">
            <Link to="/questionnaire">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group px-8 py-4 rounded-full bg-primary text-primary-foreground font-semibold text-lg flex items-center gap-2 shadow-xl shadow-primary/25"
              >
                Start Skin Analysis <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </Link>
          </div>
        </motion.div>

        {/* Features Section */}
        <div className="mt-32 grid grid-cols-1 md:grid-cols-3 gap-8 w-full text-left">
          <FeatureCard 
            icon={<Activity className="text-primary" size={32} />}
            title="Dermatologist ML Models"
            desc="Our AI is trained on thousands of clinical cases to accurately identify skin types and concerns."
          />
          <FeatureCard 
            icon={<Sparkles className="text-accent-foreground" size={32} />}
            title="Hyper-Personalized"
            desc="No generic advice. We factor in your lifestyle, environment, and specific skin goals."
          />
          <FeatureCard 
            icon={<ShieldCheck className="text-success" size={32} />}
            title="Privacy First"
            desc="Your uploaded images are processed securely and never shared with third parties."
          />
        </div>
      </main>
    </div>
  );
};

const FeatureCard = ({ icon, title, desc }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="p-8 rounded-[2rem] glass"
  >
    <div className="mb-6 inline-block p-4 rounded-2xl bg-white/50 dark:bg-black/50 shadow-sm">{icon}</div>
    <h3 className="text-xl font-bold mb-3 text-foreground">{title}</h3>
    <p className="text-muted-foreground leading-relaxed">{desc}</p>
  </motion.div>
);

export default LandingPage;
