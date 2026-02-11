import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, AlertCircle, Mountain, Lightbulb, Zap, Trophy } from "lucide-react";
import SituationSection from "@/components/sections/SituationSection";
import ChallengeSection from "@/components/sections/ChallengeSection";
import ApproachSection from "@/components/sections/ApproachSection";
import ExecutionSection from "@/components/sections/ExecutionSection";
import OutcomeSection from "@/components/sections/OutcomeSection";
import AnimatedCounter from "@/components/AnimatedCounter";

const slides = [
  {
    id: "title",
    title: "Partner Connector Crisis Response",
    subtitle: "Executive Project Review",
    icon: null,
    content: (
      <div className="flex flex-col items-center justify-center h-full gap-8">
        <p className="text-xl text-muted-foreground max-w-2xl text-center leading-relaxed">
          How I transformed a critical partner disruption into a strategic modernization opportunity, protecting 1,250+ customers and $XXXM in ARR with zero churn.
        </p>
        <div className="grid grid-cols-3 gap-10 mt-4">
          <AnimatedCounter end={1250} suffix="+" label="Customers Protected" />
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-primary">$XXXM</div>
            <div className="text-sm font-semibold text-foreground mt-1">ARR Secured</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-primary">Zero</div>
            <div className="text-sm font-semibold text-foreground mt-1">Customer Churn</div>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "situation",
    title: "The Situation",
    subtitle: "What was broken?",
    icon: <AlertCircle className="w-6 h-6" />,
    content: <SituationSection />,
  },
  {
    id: "challenge",
    title: "The Challenge",
    subtitle: "What made it hard?",
    icon: <Mountain className="w-6 h-6" />,
    content: <ChallengeSection />,
  },
  {
    id: "approach",
    title: "The Approach",
    subtitle: "How did we break it down?",
    icon: <Lightbulb className="w-6 h-6" />,
    content: <ApproachSection />,
  },
  {
    id: "execution",
    title: "The Execution",
    subtitle: "From idea to impact",
    icon: <Zap className="w-6 h-6" />,
    content: <ExecutionSection />,
  },
  {
    id: "outcome",
    title: "The Outcome",
    subtitle: "Tangible results",
    icon: <Trophy className="w-6 h-6" />,
    content: <OutcomeSection />,
  },
];

interface PresentationModeProps {
  onClose: () => void;
}

const PresentationMode = ({ onClose }: PresentationModeProps) => {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  const goNext = useCallback(() => {
    if (current < slides.length - 1) {
      setDirection(1);
      setCurrent((c) => c + 1);
    }
  }, [current]);

  const goPrev = useCallback(() => {
    if (current > 0) {
      setDirection(-1);
      setCurrent((c) => c - 1);
    }
  }, [current]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        goNext();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      } else if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [goNext, goPrev, onClose]);

  // Try fullscreen on mount
  useEffect(() => {
    document.documentElement.requestFullscreen?.().catch(() => {});
    return () => {
      document.exitFullscreen?.().catch(() => {});
    };
  }, []);

  const slide = slides[current];

  const variants = {
    enter: (dir: number) => ({ x: dir >= 0 ? 300 : -300, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir >= 0 ? -300 : 300, opacity: 0 }),
  };

  return (
    <div className="fixed inset-0 z-[100] bg-background flex flex-col">
      {/* Top bar */}
      <div className="flex items-center justify-between px-6 py-3 border-b border-border bg-card/80 backdrop-blur-sm">
        <div className="flex items-center gap-3">
          {slide.icon && (
            <div className="w-9 h-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
              {slide.icon}
            </div>
          )}
          <div>
            <h2 className="text-base font-semibold text-foreground">{slide.title}</h2>
            <p className="text-xs text-muted-foreground">{slide.subtitle}</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-xs text-muted-foreground font-medium">
            {current + 1} / {slides.length}
          </span>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-md flex items-center justify-center hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Slide content */}
      <div className="flex-1 relative overflow-hidden">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={slide.id}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="absolute inset-0 flex items-start justify-center overflow-y-auto"
          >
            <div className="w-full max-w-4xl mx-auto px-8 py-10">
              {current === 0 ? (
                slide.content
              ) : (
                <>
                  <h1 className="text-2xl font-bold text-foreground mb-1">{slide.title}</h1>
                  <p className="text-sm text-muted-foreground mb-6">{slide.subtitle}</p>
                  {slide.content}
                </>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom nav */}
      <div className="flex items-center justify-between px-6 py-3 border-t border-border bg-card/80 backdrop-blur-sm">
        <button
          onClick={goPrev}
          disabled={current === 0}
          className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          Previous
        </button>

        {/* Progress dots */}
        <div className="flex items-center gap-1.5">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setDirection(i > current ? 1 : -1);
                setCurrent(i);
              }}
              className={`w-2 h-2 rounded-full transition-all duration-200 ${
                i === current ? "bg-primary w-6" : "bg-border hover:bg-muted-foreground"
              }`}
            />
          ))}
        </div>

        <button
          onClick={goNext}
          disabled={current === slides.length - 1}
          className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        >
          Next
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default PresentationMode;
