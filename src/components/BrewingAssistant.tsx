import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, AlertTriangle, ChevronRight, CheckCircle2, Clock, Scale, Thermometer, Gauge } from 'lucide-react';
import { BREW_GUIDES } from '../data';
import { BrewGuide, BrewStep } from '../types';

export default function BrewingAssistant() {
  const [selectedGuideId, setSelectedGuideId] = useState('v60');
  const [coffeeGramInput, setCoffeeGramInput] = useState<number>(15);
  
  // Timer States
  const [timerRunning, setTimerRunning] = useState(false);
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [stepSecondsLeft, setStepSecondsLeft] = useState(0);
  const [totalSecondsElapsed, setTotalSecondsElapsed] = useState(0);
  const [bellAlert, setBellAlert] = useState(false);

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const guide = BREW_GUIDES.find(g => g.id === selectedGuideId) || BREW_GUIDES[0];
  const steps = guide.steps;
  const currentStep = steps[currentStepIdx];

  // Ratio calculations
  const parseRatioValue = (ratioStr: string): number => {
    // parses "1:15" to 15
    const parts = ratioStr.split(':');
    if (parts.length === 2) {
      const parsedRight = parseFloat(parts[1]);
      if (!isNaN(parsedRight)) return parsedRight;
    }
    return 15;
  };

  const ratioWeightValue = parseRatioValue(guide.ratio);
  const calculatedWaterGram = Math.round(coffeeGramInput * ratioWeightValue);

  // Initialize Timer for Step
  const initStepTimer = (stepIdx: number) => {
    if (steps[stepIdx]) {
      setStepSecondsLeft(steps[stepIdx].duration);
    }
  };

  // Reset Everything
  const handleReset = () => {
    setTimerRunning(false);
    if (timerRef.current) clearInterval(timerRef.current);
    setCurrentStepIdx(0);
    setTotalSecondsElapsed(0);
    initStepTimer(0);
  };

  // Skip / change step
  const handleJumpToStep = (idx: number) => {
    setCurrentStepIdx(idx);
    setStepSecondsLeft(steps[idx].duration);
    setBellAlert(false);
  };

  // Trigger alert chime
  const triggerStepChime = () => {
    setBellAlert(true);
    setTimeout(() => setBellAlert(false), 3000);
  };

  useEffect(() => {
    initStepTimer(0);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [selectedGuideId]);

  // Main Timer Effect
  useEffect(() => {
    if (timerRunning) {
      timerRef.current = setInterval(() => {
        setTotalSecondsElapsed(prev => prev + 1);
        
        setStepSecondsLeft(prevSeconds => {
          if (prevSeconds <= 1) {
            // Step complete! Progress to next step or stop
            triggerStepChime();
            
            if (currentStepIdx < steps.length - 1) {
              const nextIdx = currentStepIdx + 1;
              setCurrentStepIdx(nextIdx);
              return steps[nextIdx].duration;
            } else {
              // Entire brew completed!
              setTimerRunning(false);
              return 0;
            }
          }
          return prevSeconds - 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [timerRunning, currentStepIdx, steps]);

  // Format MM:SS
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <div className="space-y-8 animate-fade-in" id="brewing-assistant-tab">
      {/* Selector and Recipe specs banner */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Guides Menu & Ratio Tool */}
        <div className="lg:col-span-4 bg-white rounded-xl border border-stone-200/90 shadow-sm p-6 space-y-6">
          <div className="space-y-1.5">
            <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-[#0c2340]">
              Filter Craft Methods
            </h3>
            <p className="text-[11px] text-stone-500 font-sans">
              Choose your appliance to fetch estate custom timing variables:
            </p>
          </div>

          <div className="flex flex-col space-y-2">
            {BREW_GUIDES.map(g => (
              <button
                key={g.id}
                onClick={() => {
                  setSelectedGuideId(g.id);
                  handleReset();
                }}
                className={`w-full text-left p-3.5 rounded-lg border font-sans text-xs transition-all ${
                  selectedGuideId === g.id
                    ? 'border-[#0c2340] bg-blue-50/25 ring-1 ring-[#0c2340]'
                    : 'border-stone-150 hover:border-stone-400'
                }`}
              >
                <div className="flex justify-between items-center font-bold text-stone-900">
                  <span>{g.name}</span>
                  <span className={`px-2 py-0.5 rounded text-[9px] uppercase font-mono ${
                    g.difficulty === 'Beginner' ? 'bg-emerald-100 text-emerald-800' :
                    g.difficulty === 'Intermediate' ? 'bg-amber-100 text-amber-800' :
                    'bg-indigo-100 text-indigo-800'
                  }`}>
                    {g.difficulty}
                  </span>
                </div>
                <p className="text-[11px] text-stone-500 font-normal leading-relaxed mt-1">{g.description.substring(0, 110)}...</p>
              </button>
            ))}
          </div>

          {/* Interactive Dosing Calculator */}
          <div className="bg-stone-50 p-4 rounded-xl border border-stone-200/60 space-y-4">
            <h4 className="text-xs font-mono font-bold uppercase text-[#0c2340] flex items-center space-x-1">
              <Scale className="h-3.5 w-3.5" />
              <span>Dose Calculator</span>
            </h4>
            
            <div className="space-y-3 font-sans">
              <div className="space-y-1">
                <label className="text-xs text-stone-600 font-medium flex justify-between">
                  <span>Coffee Beans Weight:</span>
                  <span className="font-bold text-stone-950">{coffeeGramInput}g</span>
                </label>
                <input
                  type="range"
                  min="10"
                  max="40"
                  step="1"
                  value={coffeeGramInput}
                  onChange={(e) => {
                    setCoffeeGramInput(parseInt(e.target.value));
                    handleReset();
                  }}
                  className="w-full accent-[#0c2340]"
                />
              </div>

              <div className="pt-2.5 border-t border-stone-200 grid grid-cols-2 gap-2 text-center text-xs">
                <div>
                  <span className="text-[10px] text-stone-500 block uppercase font-mono">Water Ratio</span>
                  <span className="font-bold text-stone-800 block mt-0.5">{guide.ratio}</span>
                </div>
                <div>
                  <span className="text-[10px] text-stone-500 block uppercase font-mono">Required Water</span>
                  <span className="font-bold text-amber-600 block mt-0.5">{calculatedWaterGram}g (ml)</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* The active Brew Desk & Timer */}
        <div className="lg:col-span-8 bg-white rounded-xl border border-stone-200 shadow-sm p-6 space-y-6">
          {/* Guide Quick-specs Bar */}
          <div className="flex flex-wrap gap-4 items-center justify-between border-b border-stone-150 pb-5">
            <div className="space-y-1">
              <h2 className="text-xl sm:text-2xl font-sans font-black text-stone-900 tracking-tight">
                {guide.name}
              </h2>
              <p className="text-xs text-stone-500 font-sans">
                Ratio configured: <strong className="text-stone-800">{coffeeGramInput}g coffee</strong> to <strong className="text-stone-800">{calculatedWaterGram}g water</strong>
              </p>
            </div>

            <div className="flex space-x-4 text-xs font-sans">
              <div className="flex items-center space-x-1.5 bg-stone-50 border border-stone-200 px-3 py-1.5 rounded-lg text-stone-600">
                <Gauge className="h-4 w-4 text-amber-500" />
                <div>
                  <span className="text-[9px] font-mono text-stone-400 uppercase block">Grind</span>
                  <span className="font-bold text-xs">{guide.recommendedGrind}</span>
                </div>
              </div>
              <div className="flex items-center space-x-1.5 bg-stone-50 border border-stone-200 px-3 py-1.5 rounded-lg text-stone-600">
                <Thermometer className="h-4 w-4 text-rose-500" />
                <div>
                  <span className="text-[9px] font-mono text-stone-400 uppercase block">Temp</span>
                  <span className="font-bold text-xs">{guide.waterTemp}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Core Interactive Action Panel */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            {/* Countdown visualization circle dial */}
            <div className="md:col-span-5 flex flex-col items-center">
              <div className={`relative h-44 w-44 rounded-full border-4 flex flex-col items-center justify-center transition-all shadow-inner ${
                timerRunning 
                  ? 'border-amber-400 bg-amber-50/10 scale-105 animate-pulse' 
                  : 'border-stone-200 bg-stone-50'
              }`}>
                {bellAlert && (
                  <div className="absolute top-5 bg-amber-400 text-slate-900 text-[10px] font-bold font-mono px-2 py-0.5 rounded shadow z-10 animate-bounce">
                    🛎️ BEEP!
                  </div>
                )}
                
                <span className="text-3xl font-mono font-black text-stone-900 tracking-tight">
                  {formatTime(stepSecondsLeft)}
                </span>
                <span className="text-[10px] text-stone-500 font-mono tracking-widest uppercase mt-1">
                  Step {currentStepIdx + 1} of {steps.length}
                </span>

                <div className="text-center mt-2">
                  <span className="text-[10px] text-stone-400 block font-mono">Elapsed</span>
                  <span className="text-xs text-stone-700 font-bold">{formatTime(totalSecondsElapsed)}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-3 mt-5">
                <button
                  onClick={() => setTimerRunning(!timerRunning)}
                  className={`px-5 py-2.5 rounded-full font-sans font-bold text-sm shadow flex items-center space-x-1.5 transition-colors ${
                    timerRunning 
                      ? 'bg-amber-400 hover:bg-amber-300 text-slate-900' 
                      : 'bg-[#0c2340] hover:bg-[#1a3d64] text-[#fcfbf7]'
                  }`}
                >
                  {timerRunning ? <Pause className="h-4 w-4 text-slate-900" /> : <Play className="h-4 w-4 text-[#fcfbf7]" />}
                  <span>{timerRunning ? 'Pause' : 'Start Timer'}</span>
                </button>

                <button
                  onClick={handleReset}
                  className="p-2.5 text-stone-600 hover:text-stone-900 border border-stone-200 hover:border-stone-400 bg-white rounded-full shadow transition-colors"
                  title="Reset Timer"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Instruction description cards */}
            <div className="md:col-span-7 space-y-4">
              <div className="bg-[#0c2340] text-[#fcfbf7] p-5 rounded-xl border border-blue-950 space-y-3 shadow">
                <div className="flex justify-between items-center border-b border-blue-900/40 pb-2">
                  <span className="text-[10px] font-mono uppercase text-amber-400 tracking-wider font-extrabold">
                    ACTIVE BREW STEP
                  </span>
                  <span className="text-xs text-stone-300 font-mono flex items-center">
                    <Clock className="h-3 w-3 mr-1" />
                    Step Duration: {currentStep?.duration}s
                  </span>
                </div>
                <h4 className="font-sans text-base font-bold text-white">
                  {currentStepIdx + 1}. {currentStep?.title}
                </h4>
                <p className="text-stone-300 font-sans text-xs leading-relaxed">
                  {currentStep?.description}
                </p>
              </div>

              {/* Step indicator tracker */}
              <div className="space-y-1.5" id="step-indicators-tracker">
                <span className="text-[10px] font-mono text-stone-500 uppercase font-black tracking-wider block">
                  Method Milestones
                </span>
                <div className="flex flex-col space-y-1.5">
                  {steps.map((step, idx) => {
                    const isCompleted = idx < currentStepIdx;
                    const isActive = idx === currentStepIdx;
                    return (
                      <div
                        key={step.id}
                        onClick={() => handleJumpToStep(idx)}
                        className={`flex items-center justify-between p-2 rounded-lg text-xs leading-none cursor-pointer transition-all ${
                          isActive 
                            ? 'bg-blue-50/60 border border-[#0c2340]/40' 
                            : 'hover:bg-stone-50 border border-transparent'
                        }`}
                      >
                        <div className="flex items-center space-x-2 truncate">
                          {isCompleted ? (
                            <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                          ) : (
                            <div className={`h-4 text-[10px] w-4 rounded-full border flex items-center justify-center font-bold font-mono transition-colors shrink-0 ${
                              isActive 
                                ? 'bg-[#0c2340] text-[#fcfbf7] border-[#0c2340]' 
                                : 'border-stone-300 text-stone-500'
                            }`}>
                              {idx + 1}
                            </div>
                          )}
                          <span className={`font-sans truncate ${isActive ? 'font-bold text-stone-900' : 'text-stone-600'}`}>
                            {step.title}
                          </span>
                        </div>
                        <span className="text-[10px] font-mono text-stone-400 shrink-0">{step.duration}s</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
