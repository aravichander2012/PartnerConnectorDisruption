import { Badge } from "@/components/ui/badge";
import { Shield, Scale, Megaphone, FileWarning, Users, Briefcase } from "lucide-react";

const stakeholders = [
  { name: "Legal", icon: <Scale className="w-4 h-4" />, role: "Contract interpretation & escalation" },
  { name: "Engineering", icon: <Shield className="w-4 h-4" />, role: "Technical feasibility assessment" },
  { name: "Sales", icon: <Briefcase className="w-4 h-4" />, role: "Pipeline & deal protection" },
  { name: "Customer Success", icon: <Users className="w-4 h-4" />, role: "Retention & outreach" },
  { name: "Support", icon: <Megaphone className="w-4 h-4" />, role: "Customer communication" },
  { name: "Partners", icon: <FileWarning className="w-4 h-4" />, role: "Relationship management" },
];

const risks = [
  { label: "Contract Ambiguity", severity: "High", desc: "Unclear what 'program termination' meant for existing access" },
  { label: "Competitive Pressure", severity: "High", desc: "Company X sales teams actively pushing their own competing solution" },
  { label: "Customer Trust Erosion", severity: "Critical", desc: "1,250+ customers uncertain about the future of their integrations" },
];

const ChallengeSection = () => (
  <div className="space-y-6">
    <p className="text-muted-foreground leading-relaxed">
      This wasn't a simple technical problem. It required navigating legal ambiguity, 
      competitive dynamics, and cross-functional alignment under extreme time pressure.
    </p>

    {/* Stakeholder Map */}
    <div>
      <h3 className="text-sm font-semibold text-foreground mb-3 uppercase tracking-wide">Cross-Functional Stakeholders</h3>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {stakeholders.map((s) => (
          <div key={s.name} className="rounded-lg border border-border p-3 flex items-start gap-2.5">
            <div className="w-8 h-8 rounded-md bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
              {s.icon}
            </div>
            <div>
              <div className="text-sm font-medium text-card-foreground">{s.name}</div>
              <div className="text-xs text-muted-foreground">{s.role}</div>
            </div>
          </div>
        ))}
      </div>
    </div>

    {/* Risk Matrix */}
    <div>
      <h3 className="text-sm font-semibold text-foreground mb-3 uppercase tracking-wide">Risk Assessment</h3>
      <div className="space-y-2">
        {risks.map((r) => (
          <div key={r.label} className="rounded-lg border border-border p-3 flex items-center justify-between gap-3">
            <div>
              <div className="text-sm font-medium text-card-foreground">{r.label}</div>
              <div className="text-xs text-muted-foreground">{r.desc}</div>
            </div>
            <Badge variant={r.severity === "Critical" ? "destructive" : "secondary"} className="flex-shrink-0">
              {r.severity}
            </Badge>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default ChallengeSection;
