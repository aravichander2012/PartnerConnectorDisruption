import { AlertTriangle, Users, DollarSign, TrendingDown } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const SituationSection = () => (
  <div className="space-y-6">
    {/* Narrative */}
    <p className="text-muted-foreground leading-relaxed">
      A key partner, <span className="font-semibold text-foreground">Company X</span>, abruptly terminated our participation in their developer program, 
      putting our certified connector at risk. This connector enabled financial teams to integrate critical ERP/CRM data 
      into our platform for budgeting and forecasting.
    </p>

    {/* Impact Cards */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {[
        { icon: <Users className="w-5 h-5" />, value: "1,250+", label: "Customers at Risk", color: "bg-destructive/10 text-destructive" },
        { icon: <DollarSign className="w-5 h-5" />, value: "$XXXM", label: "ARR Exposure", color: "bg-amber-100 text-amber-700" },
        { icon: <TrendingDown className="w-5 h-5" />, value: "Active", label: "Pipeline Deals Affected", color: "bg-primary/10 text-primary" },
      ].map((item) => (
        <div key={item.label} className="rounded-lg border border-border p-4 flex items-center gap-3">
          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${item.color}`}>
            {item.icon}
          </div>
          <div>
            <div className="text-xl font-bold text-card-foreground">{item.value}</div>
            <div className="text-xs text-muted-foreground">{item.label}</div>
          </div>
        </div>
      ))}
    </div>

    {/* Ambiguity callout */}
    <div className="rounded-lg bg-muted p-4 border-l-4 border-primary">
      <div className="flex items-start gap-2">
        <AlertTriangle className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
        <div>
          <p className="text-sm font-medium text-foreground">High Ambiguity Environment</p>
          <p className="text-sm text-muted-foreground mt-1">
            Unclear contract language, competitive FUD from Company X's sales teams pushing their own solution, 
            and eroding customer confidence created a volatile environment requiring immediate, decisive action.
          </p>
        </div>
      </div>
    </div>

    <div className="flex flex-wrap gap-2">
      <Badge variant="outline">Contract Ambiguity</Badge>
      <Badge variant="outline">Market FUD</Badge>
      <Badge variant="outline">Revenue at Risk</Badge>
      <Badge variant="outline">Customer Trust</Badge>
    </div>
  </div>
);

export default SituationSection;
