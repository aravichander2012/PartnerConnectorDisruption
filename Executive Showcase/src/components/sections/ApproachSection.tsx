import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Clock, GitBranch } from "lucide-react";

const timelineSteps = [
  { day: "Day 1", action: "Received termination notice from Company X" },
  { day: "Day 2", action: "Assembled cross-functional working group" },
  { day: "Day 3", action: "Clarified contract: separated proprietary vs. public API functionality" },
  { day: "Day 4", action: "Validated supportable capabilities with Legal; prepared escalation strategy" },
  { day: "Day 5", action: "Presented full proposal to CTO & General Manager" },
];

const ApproachSection = () => (
  <div className="space-y-6">
    <p className="text-muted-foreground leading-relaxed">
      Speed and clarity were essential. Within days, we moved from ambiguity to a structured, 
      executive-endorsed response plan by separating fact from fear and building consensus.
    </p>

    {/* Decision Framework */}
    <div className="rounded-lg bg-muted p-5">
      <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
        <GitBranch className="w-4 h-4 text-primary" />
        Key Insight: Separating Proprietary from Public
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="bg-card rounded-lg p-4 border border-border">
          <Badge className="mb-2">Proprietary API</Badge>
          <p className="text-sm text-muted-foreground">Built under Company X's developer program, subject to termination terms</p>
        </div>
        <div className="bg-card rounded-lg p-4 border border-border">
          <Badge variant="secondary" className="mb-2">Public API</Badge>
          <p className="text-sm text-muted-foreground">Built using publicly available APIs with user-authenticated access, not affected</p>
        </div>
      </div>
    </div>

    {/* Timeline */}
    <div>
      <h3 className="text-sm font-semibold text-foreground mb-3 uppercase tracking-wide flex items-center gap-2">
        <Clock className="w-4 h-4 text-primary" />
        First 5 Days: From Notice to Executive Alignment
      </h3>
      <div className="relative space-y-0">
        {timelineSteps.map((step, i) => (
          <div key={i} className="flex gap-3 items-start pb-4 last:pb-0">
            <div className="flex flex-col items-center">
              <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold flex-shrink-0">
                {i + 1}
              </div>
              {i < timelineSteps.length - 1 && <div className="w-0.5 h-full bg-border mt-1 min-h-[16px]" />}
            </div>
            <div className="pt-1">
              <span className="text-xs font-semibold text-primary">{step.day}</span>
              <p className="text-sm text-card-foreground">{step.action}</p>
            </div>
          </div>
        ))}
      </div>
    </div>

    {/* 3 Workstreams Preview */}
    <div className="rounded-lg border border-primary/20 bg-primary/5 p-4">
      <h3 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
        <CheckCircle2 className="w-4 h-4 text-primary" />
        Structured 3 Parallel Workstreams
      </h3>
      <p className="text-sm text-muted-foreground">
        Recognizing this wasn't just a software problem, we launched three simultaneous tracks: 
        <strong className="text-foreground"> Customer Stability</strong>, 
        <strong className="text-foreground"> In-Flight Protection</strong>, and 
        <strong className="text-foreground"> Future Strategy</strong>.
      </p>
    </div>
  </div>
);

export default ApproachSection;
