import { useState, useCallback, useRef, useEffect } from "react";
import { Play, Pause, Square, SkipForward, Volume2 } from "lucide-react";

interface StepReaderProps {
  steps: string[];
  recipeName: string;
}

const StepReader = ({ steps, recipeName }: StepReaderProps) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentStep, setCurrentStep] = useState(-1);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const stepsRef = useRef(steps);
  const currentStepRef = useRef(-1);

  useEffect(() => {
    stepsRef.current = steps;
  }, [steps]);

  useEffect(() => {
    currentStepRef.current = currentStep;
  }, [currentStep]);

  useEffect(() => {
    return () => {
      window.speechSynthesis.cancel();
    };
  }, []);

  const speakStep = useCallback((stepIndex: number) => {
    window.speechSynthesis.cancel();

    if (stepIndex >= stepsRef.current.length) {
      setIsPlaying(false);
      setCurrentStep(-1);
      return;
    }

    setCurrentStep(stepIndex);
    currentStepRef.current = stepIndex;

    const text = `Step ${stepIndex + 1}. ${stepsRef.current[stepIndex]}`;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.9;
    utterance.pitch = 1;
    utterance.volume = 1;

    utterance.onend = () => {
      const next = currentStepRef.current + 1;
      if (next < stepsRef.current.length) {
        setTimeout(() => speakStep(next), 800);
      } else {
        setIsPlaying(false);
        setCurrentStep(-1);
      }
    };

    utterance.onerror = () => {
      setIsPlaying(false);
      setCurrentStep(-1);
    };

    utteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  }, []);

  const handlePlay = useCallback(() => {
    if (isPlaying) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
      setCurrentStep(-1);
      return;
    }
    setIsPlaying(true);

    // Announce recipe name first
    const intro = new SpeechSynthesisUtterance(`Now reading: ${recipeName}. Let's begin.`);
    intro.rate = 0.9;
    intro.onend = () => {
      setTimeout(() => speakStep(0), 500);
    };
    window.speechSynthesis.speak(intro);
  }, [isPlaying, recipeName, speakStep]);

  const handleStop = useCallback(() => {
    window.speechSynthesis.cancel();
    setIsPlaying(false);
    setCurrentStep(-1);
  }, []);

  const handleSkip = useCallback(() => {
    if (!isPlaying) return;
    const next = currentStepRef.current + 1;
    if (next < stepsRef.current.length) {
      speakStep(next);
    } else {
      handleStop();
    }
  }, [isPlaying, speakStep, handleStop]);

  const handlePlayStep = useCallback((index: number) => {
    window.speechSynthesis.cancel();
    setIsPlaying(true);
    speakStep(index);
  }, [speakStep]);

  return (
    <div className="mt-4">
      {/* Controls */}
      <div className="flex flex-wrap items-center gap-2 mb-4">
        <button
          onClick={handlePlay}
          className="flex items-center gap-2 bg-brand-cyan text-black border-2 border-black p-2 font-mono font-bold text-xs shadow-brutal-sm neo-press uppercase transition-colors"
        >
          {isPlaying ? (
            <>
              <Pause className="w-4 h-4" /> PAUSE
            </>
          ) : (
            <>
              <Play className="w-4 h-4" /> READ STEPS
            </>
          )}
        </button>
        {isPlaying && (
          <>
            <button
              onClick={handleSkip}
              className="flex items-center gap-2 bg-brand-surface text-brand-text border-2 border-brand-border p-2 font-mono font-bold text-xs shadow-brutal-sm neo-press uppercase hover:bg-brand-card transition-colors"
            >
              <SkipForward className="w-4 h-4" /> NEXT_STEP
            </button>
            <button
              onClick={handleStop}
              className="flex items-center gap-2 bg-red-500 text-white border-2 border-black p-2 font-mono font-bold text-xs shadow-brutal-sm neo-press uppercase transition-colors"
            >
              <Square className="w-4 h-4" /> STOP
            </button>
          </>
        )}
      </div>

      {/* Steps with individual play buttons */}
      <ol className="space-y-3">
        {steps.map((step, i) => (
          <li
            key={i}
            className={`flex gap-3 p-3 transition-all border-2 ${
              currentStep === i
                ? "bg-brand-card border-brand-lightgreen shadow-brutal-sm"
                : "bg-brand-surface border-brand-border"
            }`}
          >
            <button
              onClick={() => handlePlayStep(i)}
              className={`flex-shrink-0 mt-0.5 w-8 h-8 font-mono text-xs font-bold border-2 flex items-center justify-center transition-colors shadow-brutal-sm ${currentStep === i ? "bg-brand-lightgreen text-black border-black" : "bg-brand-surface text-brand-text border-brand-border hover:bg-brand-card hover:border-brand-lightgreen hover:text-brand-lightgreen"}`}
              title={`Play step ${i + 1}`}
            >
              {currentStep === i && isPlaying ? (
                <Volume2 className="w-4 h-4 animate-pulse" />
              ) : (
                <span>{i + 1}</span>
              )}
            </button>
            <p className="font-mono text-xs text-brand-text leading-relaxed pt-1">{step}</p>
          </li>
        ))}
      </ol>
    </div>
  );
};

export default StepReader;
