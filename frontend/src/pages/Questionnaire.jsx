import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Camera, Upload, ArrowRight, ArrowLeft, CheckCircle2 } from 'lucide-react';
import axios from 'axios';

const steps = [
  { id: 1, title: 'Basic Info' },
  { id: 2, title: 'Skin Type' },
  { id: 3, title: 'Concerns' },
  { id: 4, title: 'Lifestyle' },
  { id: 5, title: 'Upload Photo' }
];

const skinTypes = ['Oily', 'Dry', 'Combination', 'Sensitive', 'Normal'];
const concernsList = ['Acne', 'Pigmentation', 'Dark spots', 'Wrinkles', 'Dull skin', 'Redness'];

const Questionnaire = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    name: '', age: '', gender: '',
    skinType: '',
    concerns: [],
    sleepHours: '', waterIntake: '', dietType: '',
    image: null, imagePreview: null
  });

  const handleNext = () => setCurrentStep(prev => Math.min(prev + 1, steps.length));
  const handleBack = () => setCurrentStep(prev => Math.max(prev - 1, 1));

  const toggleConcern = (concern) => {
    setFormData(prev => ({
      ...prev,
      concerns: prev.concerns.includes(concern) 
        ? prev.concerns.filter(c => c !== concern)
        : [...prev.concerns, concern]
    }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData(prev => ({
        ...prev,
        image: file,
        imagePreview: URL.createObjectURL(file)
      }));
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    // Prepare FormData for the backend API
    const data = new FormData();
    data.append('age', formData.age);
    data.append('gender', formData.gender);
    data.append('skin_type', formData.skinType);
    data.append('concerns', formData.concerns.join(','));
    data.append('sleep_hours', formData.sleepHours);
    data.append('water_intake', formData.waterIntake);
    data.append('diet_type', formData.dietType);
    if(formData.image) data.append('image', formData.image);

    try {
      // Mocked URL: In production replace with actual backend endpoint
      const res = await axios.post('http://127.0.0.1:8000/api/analysis/analyze', data);
      navigate('/dashboard', { state: { result: res.data } });
    } catch (error) {
      console.error(error);
      alert('Analysis failed. Check your API server is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background py-12 px-4 flex justify-center items-center">
      <div className="w-full max-w-3xl glass rounded-3xl p-8 shadow-2xl">
        {/* Progress Bar */}
        <div className="mb-12">
          <div className="flex justify-between mb-4">
            {steps.map(step => (
              <div key={step.id} className={`text-sm font-medium ${currentStep >= step.id ? 'text-primary' : 'text-muted-foreground'}`}>
                {step.title}
              </div>
            ))}
          </div>
          <div className="h-2 bg-secondary rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-primary"
              initial={{ width: 0 }}
              animate={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>

        {/* Steps Content */}
        <div className="min-h-[400px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -50, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {currentStep === 1 && (
                <div className="space-y-6">
                  <h2 className="text-3xl font-bold">Let's get to know you</h2>
                  <input type="text" placeholder="Name" className="w-full p-4 rounded-xl border bg-white/50 dark:bg-black/50 focus:ring-2 focus:ring-primary outline-none" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                  <input type="number" placeholder="Age" className="w-full p-4 rounded-xl border bg-white/50 dark:bg-black/50 focus:ring-2 focus:ring-primary outline-none" value={formData.age} onChange={e => setFormData({...formData, age: e.target.value})} />
                  <select className="w-full p-4 rounded-xl border bg-white/50 dark:bg-black/50 focus:ring-2 focus:ring-primary outline-none" value={formData.gender} onChange={e => setFormData({...formData, gender: e.target.value})}>
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              )}

              {currentStep === 2 && (
                <div className="space-y-6">
                  <h2 className="text-3xl font-bold">What's your skin type?</h2>
                  <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                    {skinTypes.map(type => (
                      <button 
                        key={type}
                        onClick={() => setFormData({...formData, skinType: type})}
                        className={`p-6 rounded-2xl border-2 transition-all ${formData.skinType === type ? 'border-primary bg-primary/10' : 'border-transparent bg-secondary hover:bg-secondary/80'}`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {currentStep === 3 && (
                <div className="space-y-6">
                  <h2 className="text-3xl font-bold">Identify your concerns</h2>
                  <p className="text-muted-foreground">Select all that apply.</p>
                  <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                    {concernsList.map(concern => (
                      <button 
                        key={concern}
                        onClick={() => toggleConcern(concern)}
                        className={`p-6 rounded-2xl border-2 flex justify-between items-center transition-all ${formData.concerns.includes(concern) ? 'border-primary bg-primary/10' : 'border-transparent bg-secondary hover:bg-secondary/80'}`}
                      >
                        {concern}
                        {formData.concerns.includes(concern) && <CheckCircle2 className="text-primary" size={20} />}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {currentStep === 4 && (
                <div className="space-y-6">
                  <h2 className="text-3xl font-bold">Lifestyle Habits</h2>
                  <div>
                    <label className="block mb-2 text-sm font-medium">Average Sleep (Hours)</label>
                    <input type="number" className="w-full p-4 rounded-xl border bg-white/50 dark:bg-black/50 focus:ring-2 focus:ring-primary outline-none" value={formData.sleepHours} onChange={e => setFormData({...formData, sleepHours: e.target.value})} />
                  </div>
                  <div>
                    <label className="block mb-2 text-sm font-medium">Daily Water Intake (Liters)</label>
                    <input type="number" step="0.1" className="w-full p-4 rounded-xl border bg-white/50 dark:bg-black/50 focus:ring-2 focus:ring-primary outline-none" value={formData.waterIntake} onChange={e => setFormData({...formData, waterIntake: e.target.value})} />
                  </div>
                  <div>
                    <label className="block mb-2 text-sm font-medium">Diet Type</label>
                    <select className="w-full p-4 rounded-xl border bg-white/50 dark:bg-black/50 focus:ring-2 focus:ring-primary outline-none" value={formData.dietType} onChange={e => setFormData({...formData, dietType: e.target.value})}>
                      <option value="">Select Diet</option>
                      <option value="Balanced">Balanced</option>
                      <option value="Vegetarian">Vegetarian</option>
                      <option value="Vegan">Vegan</option>
                      <option value="Keto">Keto</option>
                      <option value="High Sugar/Junk">High Sugar/Fast Food</option>
                    </select>
                  </div>
                </div>
              )}

              {currentStep === 5 && (
                <div className="space-y-6">
                  <h2 className="text-3xl font-bold">Upload a clear photo</h2>
                  <p className="text-muted-foreground">For best results, use natural lighting and no makeup.</p>
                  
                  {!formData.imagePreview ? (
                    <label className="w-full h-64 border-2 border-dashed border-primary/50 rounded-3xl flex flex-col items-center justify-center cursor-pointer hover:bg-primary/5 transition-colors">
                      <Camera size={48} className="text-primary/50 mb-4" />
                      <span className="text-primary font-medium">Tap to take or upload a photo</span>
                      <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                    </label>
                  ) : (
                    <div className="relative w-full h-80 rounded-3xl overflow-hidden group">
                      <img src={formData.imagePreview} alt="Preview" className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <label className="px-6 py-3 bg-white text-black font-medium rounded-full cursor-pointer">
                          Retake Photo
                          <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                        </label>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation */}
        <div className="flex justify-between mt-12 pt-6 border-t border-border">
          <button 
            onClick={handleBack} 
            className={`px-6 py-3 font-medium flex items-center gap-2 ${currentStep === 1 ? 'opacity-0 pointer-events-none' : 'text-muted-foreground hover:text-foreground'}`}
          >
            <ArrowLeft size={18} /> Back
          </button>
          
          {currentStep < steps.length ? (
            <button 
              onClick={handleNext}
              className="px-8 py-3 bg-foreground text-background rounded-full font-medium flex items-center gap-2 hover:bg-foreground/90 transition-all shadow-lg shadow-foreground/20"
            >
              Next <ArrowRight size={18} />
            </button>
          ) : (
            <button 
              onClick={handleSubmit} disabled={loading || !formData.image}
              className="px-8 py-3 bg-primary text-primary-foreground rounded-full font-medium flex items-center gap-2 hover:bg-primary/90 transition-all shadow-lg shadow-primary/25 disabled:opacity-50"
            >
              {loading ? 'Analyzing...' : 'Submit & Analyze'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Questionnaire;
