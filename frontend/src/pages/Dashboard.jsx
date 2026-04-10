import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sun, Moon, AlertCircle, Droplets, ArrowLeft } from 'lucide-react';

const Dashboard = () => {
  const location = useLocation();
  const result = location.state?.result;
  
  if (!result) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold mb-4">No Data Found</h2>
        <Link to="/questionnaire" className="text-primary hover:underline">Take the Questionnaire first</Link>
      </div>
    );
  }

  // Determine score color
  const getScoreColor = (score) => {
    if(score >= 85) return 'text-success';
    if(score >= 60) return 'text-warning';
    return 'text-error';
  };

  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="max-w-5xl mx-auto space-y-8">
        
        <Link to="/" className="inline-flex items-center text-muted-foreground hover:text-foreground transition-colors mb-4">
          <ArrowLeft size={18} className="mr-2" /> Back to Home
        </Link>
        <div className="flex flex-col md:flex-row gap-8">
          {/* Score Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="md:w-1/3 glass rounded-[2rem] p-8 flex flex-col items-center justify-center text-center shadow-xl"
          >
            <div className="relative w-48 h-48 flex items-center justify-center">
              {/* Circular progress equivalent (SVG) */}
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="50%" cy="50%" r="45%" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-secondary" />
                <circle 
                  cx="50%" cy="50%" r="45%" 
                  stroke="currentColor" strokeWidth="8" fill="transparent" 
                  strokeDasharray="283" 
                  strokeDashoffset={283 - (283 * result.skin_score) / 100}
                  className={`transition-all duration-1000 ${getScoreColor(result.skin_score)}`}
                />
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className={`text-5xl font-black ${getScoreColor(result.skin_score)}`}>{result.skin_score}</span>
                <span className="text-sm font-medium text-muted-foreground uppercase tracking-widest mt-1">Score</span>
              </div>
            </div>
            
            <div className="mt-8 text-left w-full">
              <h3 className="font-bold flex items-center gap-2 mb-3"><AlertCircle size={18} className="text-error" /> Detected Concerns</h3>
              <div className="flex flex-wrap gap-2">
                {result.identified_issues.map(issue => (
                  <span key={issue} className="px-3 py-1 bg-secondary rounded-lg text-sm">{issue}</span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Routine & Tips */}
          <div className="md:w-2/3 space-y-8">
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="grid md:grid-cols-2 gap-6">
              
              {/* Morning Routine */}
              <div className="glass rounded-3xl p-6 border-t-4 border-t-warning shadow-lg">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2"><Sun className="text-warning" /> Morning Routine</h3>
                <ul className="space-y-3">
                  {result.morning_routine.map((step, i) => (
                    <li key={i} className="flex items-start gap-3 text-muted-foreground">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-secondary flex items-center justify-center text-xs font-bold text-foreground">{i+1}</span>
                      {step}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Night Routine */}
              <div className="glass rounded-3xl p-6 border-t-4 border-t-foreground shadow-lg dark:border-t-primary">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2"><Moon className="text-foreground dark:text-primary" /> Night Routine</h3>
                <ul className="space-y-3">
                  {result.night_routine.map((step, i) => (
                    <li key={i} className="flex items-start gap-3 text-muted-foreground">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-secondary flex items-center justify-center text-xs font-bold text-foreground">{i+1}</span>
                      {step}
                    </li>
                  ))}
                </ul>
              </div>

            </motion.div>

            {/* Lifestyle Tips */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="glass rounded-3xl p-6 shadow-lg bg-gradient-to-br from-accent/10 to-transparent">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2"><Droplets className="text-accent-foreground" /> Lifestyle Recommendations</h3>
              <ul className="space-y-3">
                {result.lifestyle_tips.map((tip, i) => (
                  <li key={i} className="flex items-center gap-2 text-muted-foreground">
                    <div className="w-2 h-2 rounded-full bg-accent-foreground"></div>
                    {tip}
                  </li>
                ))}
              </ul>
            </motion.div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
