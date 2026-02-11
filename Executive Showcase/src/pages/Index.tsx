import { useState } from "react";
import { motion } from "framer-motion";
import { AlertCircle, Mountain, Lightbulb, Zap, Trophy, Presentation } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";
import AnimatedCounter from "@/components/AnimatedCounter";
import SectionCard from "@/components/SectionCard";
import PresentationMode from "@/components/PresentationMode";
import SituationSection from "@/components/sections/SituationSection";
import ChallengeSection from "@/components/sections/ChallengeSection";
import ApproachSection from "@/components/sections/ApproachSection";
import ExecutionSection from "@/components/sections/ExecutionSection";
import OutcomeSection from "@/components/sections/OutcomeSection";
const sections = [{
  id: "situation",
  title: "The Situation",
  subtitle: "What was broken?",
  icon: <AlertCircle className="w-5 h-5" />,
  content: <SituationSection />
}, {
  id: "challenge",
  title: "The Challenge",
  subtitle: "What made it hard?",
  icon: <Mountain className="w-5 h-5" />,
  content: <ChallengeSection />
}, {
  id: "approach",
  title: "The Approach",
  subtitle: "How did we break it down?",
  icon: <Lightbulb className="w-5 h-5" />,
  content: <ApproachSection />
}, {
  id: "execution",
  title: "The Execution",
  subtitle: "From idea to impact",
  icon: <Zap className="w-5 h-5" />,
  content: <ExecutionSection />
}, {
  id: "outcome",
  title: "The Outcome",
  subtitle: "Tangible results",
  icon: <Trophy className="w-5 h-5" />,
  content: <OutcomeSection />
}];
const Index = () => {
  const [presenting, setPresenting] = useState(false);
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  };
  return <>
    {presenting && <PresentationMode onClose={() => setPresenting(false)} />}
    <div className="min-h-screen bg-background">
      {/* Sticky Nav */}
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-4xl mx-auto px-4 flex items-center gap-1 overflow-x-auto py-2">
          {sections.map(s => <button key={s.id} onClick={() => scrollTo(s.id)} className="text-xs font-medium text-muted-foreground hover:text-primary px-3 py-1.5 rounded-md hover:bg-primary/5 transition-colors whitespace-nowrap">
              {s.title}
            </button>)}
          <div className="ml-auto flex-shrink-0 flex items-center gap-1">
            <ThemeToggle />
            <button
              onClick={() => setPresenting(true)}
              className="flex items-center gap-1.5 text-xs font-medium text-primary bg-primary/10 hover:bg-primary/15 px-3 py-1.5 rounded-md transition-colors whitespace-nowrap"
            >
              <Presentation className="w-3.5 h-3.5" />
              Present
            </button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
        <div className="max-w-4xl mx-auto px-4 pt-16 pb-12 relative">
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.6
        }}>
            <p className="text-sm font-medium text-primary mb-2 tracking-wide uppercase">Executive Project Review</p>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground leading-tight">
              Partner Connector<br />Crisis Response
            </h1>
            <p className="text-muted-foreground mt-3 max-w-xl text-base"><p className="text-muted-foreground mt-3 max-w-xl text-base">How I transformed a critical partner disruption into a strategic modernization opportunity, protecting 1,250+ customers and $XXXM in ARR with zero churn attributed to this issue.</p></p>
          </motion.div>

          {/* Metric Strip */}
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.6,
          delay: 0.2
        }} className="mt-10 grid grid-cols-3 gap-6 rounded-xl border border-border bg-card p-6 shadow-sm">
            <AnimatedCounter end={1250} suffix="+" label="Customers Protected" />
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary">$XXXM</div>
              <div className="text-sm font-semibold text-foreground mt-1">ARR Secured</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary">Zero</div>
              <div className="text-sm font-semibold text-foreground mt-1">Customer Churn</div>
            </div>
          </motion.div>
        </div>
      </header>

      {/* Sections */}
      <main className="max-w-4xl mx-auto px-4 pb-20 space-y-4 mt-4">
        {sections.map((s, i) => <div key={s.id} id={s.id}>
            <SectionCard title={s.title} subtitle={s.subtitle} icon={s.icon} defaultOpen={i === 0}>
              {s.content}
            </SectionCard>
          </div>)}
      </main>
    </div>
  </>;
};
export default Index;