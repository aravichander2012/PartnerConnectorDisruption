import AnimatedCounter from "@/components/AnimatedCounter";
import { ArrowRight } from "lucide-react";

const OutcomeSection = () => (
  <div className="space-y-6">
    {/* Metric Cards */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="rounded-lg border border-border p-6 text-center bg-primary/5">
        <div className="text-3xl font-bold text-primary">Zero</div>
        <div className="text-sm font-semibold text-card-foreground mt-1">Customer Churn</div>
        <div className="text-xs text-muted-foreground mt-0.5">Related to the partner termination</div>
      </div>
      <div className="rounded-lg border border-border p-6 text-center bg-primary/5">
        <div className="text-3xl font-bold text-primary">Zero</div>
        <div className="text-sm font-semibold text-card-foreground mt-1">Implementation Failures</div>
        <div className="text-xs text-muted-foreground mt-0.5">All in-flight deals protected</div>
      </div>
      <div className="rounded-lg border border-border p-6 text-center">
        <AnimatedCounter end={100} suffix="%" label="ARR Protected" sublabel="$XXXM revenue base secured" />
      </div>
    </div>

    {/* Forward-looking */}
    <div className="rounded-lg bg-muted p-5 border-l-4 border-accent">
      <h3 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
        <ArrowRight className="w-4 h-4 text-accent" />
        Looking Forward
      </h3>
      <p className="text-sm text-muted-foreground leading-relaxed">
        What began as a crisis became a catalyst. The partner termination accelerated our move toward 
        a <strong className="text-foreground">modern, diversified connector strategy</strong>, 
        leveraging intermediary platforms, open-source alternatives, and data virtualization. 
        This transformation directly aligns with our broader platform direction toward 
        <strong className="text-foreground"> agentic workflows and extensible integrations</strong>.
      </p>
    </div>
  </div>
);

export default OutcomeSection;
