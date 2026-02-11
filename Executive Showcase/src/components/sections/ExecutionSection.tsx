import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, Rocket, Compass, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const workstreams = [
  {
    id: "stability",
    title: "Customer Stability",
    icon: <Shield className="w-5 h-5" />,
    tagline: "Stop the bleeding, retain the base",
    details: [
      "Drafted internal and external messaging confirming existing customers retain access through 2032",
      "Mobilized Customer Support for 1:1 outreach prioritized by churn risk score",
      "Proactively addressed FUD with factual, Legal-approved communications",
      "Stabilized the customer base and prevented panic-driven churn",
    ],
  },
  {
    id: "inflight",
    title: "In-Flight Protection",
    icon: <Rocket className="w-5 h-5" />,
    tagline: "Protect active deals and implementations",
    details: [
      "Fast-tracked all active implementations to completion before any access changes",
      "Coordinated legal negotiations to extend connector allowability for recently signed customers",
      "Secured year-end extensions for deals in flight",
      "Zero mid-implementation failures during the entire transition",
    ],
  },
  {
    id: "future",
    title: "Future Strategy",
    icon: <Compass className="w-5 h-5" />,
    tagline: "Turn disruption into opportunity",
    details: [
      "Developed open-source alternative for affected proprietary functionality via a mutual partner",
      "Initiated strategic partnerships with CData/Workato as intermediary connectors",
      "Expanded integration coverage to a broader set of ERP/CRM systems",
      "Aligned strategy with platform modernization and data virtualization/agentic direction",
    ],
  },
];

const ExecutionSection = () => {
  const [active, setActive] = useState<string | null>(null);

  return (
    <div className="space-y-4">
      <p className="text-muted-foreground leading-relaxed">
        This was not going to be just a software solution. We executed three parallel workstreams 
        simultaneously to protect, stabilize, and transform.
      </p>
      <div className="grid grid-cols-1 gap-3">
        {workstreams.map((ws) => (
          <div key={ws.id}>
            <button
              onClick={() => setActive(active === ws.id ? null : ws.id)}
              className={cn(
                "w-full rounded-lg border p-4 flex items-center gap-4 text-left transition-all duration-200",
                active === ws.id
                  ? "border-primary bg-primary/5 shadow-sm"
                  : "border-border bg-card hover:border-primary/30"
              )}
            >
              <div className={cn(
                "w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors",
                active === ws.id ? "bg-primary text-primary-foreground" : "bg-primary/10 text-primary"
              )}>
                {ws.icon}
              </div>
              <div className="flex-1">
                <div className="text-sm font-semibold text-card-foreground">{ws.title}</div>
                <div className="text-xs text-muted-foreground">{ws.tagline}</div>
              </div>
              <ChevronRight className={cn(
                "w-4 h-4 text-muted-foreground transition-transform duration-200",
                active === ws.id && "rotate-90"
              )} />
            </button>
            <AnimatePresence>
              {active === ws.id && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden"
                >
                  <ul className="pl-14 pr-4 py-3 space-y-2">
                    {ws.details.map((d, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className="text-sm text-muted-foreground flex items-start gap-2"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                        {d}
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExecutionSection;
