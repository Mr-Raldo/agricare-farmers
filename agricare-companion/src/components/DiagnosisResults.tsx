import { motion } from "framer-motion";
import { Bug, Droplets, FlaskConical, Leaf, Shield, ThermometerSun, AlertTriangle } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export interface DiagnosisData {
  diseaseName: string;
  confidence: number;
  severity: "low" | "medium" | "high";
  treatment: string;
  fertilizer: string;
  irrigation: string;
  pestControl: string;
  preventiveAdvice: string;
}

const severityConfig = {
  low: { label: "Low", className: "bg-success/10 text-success border-success/20" },
  medium: { label: "Medium", className: "bg-warning/10 text-warning border-warning/20" },
  high: { label: "High", className: "bg-destructive/10 text-destructive border-destructive/20" },
};

const cards = [
  { key: "treatment" as const, icon: FlaskConical, title: "Treatment Plan", color: "text-primary" },
  { key: "fertilizer" as const, icon: Leaf, title: "Fertilizer Guidance", color: "text-success" },
  { key: "irrigation" as const, icon: Droplets, title: "Irrigation Schedule", color: "text-info" },
  { key: "pestControl" as const, icon: Bug, title: "Pest Management", color: "text-warning" },
  { key: "preventiveAdvice" as const, icon: Shield, title: "Preventive Advice", color: "text-muted-foreground" },
];

const DiagnosisResults = ({ data }: { data: DiagnosisData }) => {
  const sev = severityConfig[data.severity];

  return (
    <div className="space-y-6">
      {/* Header card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-xl border border-border bg-card p-6 shadow-card"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="h-12 w-12 rounded-xl bg-destructive/10 flex items-center justify-center shrink-0">
              <AlertTriangle className="h-6 w-6 text-destructive" />
            </div>
            <div>
              <h3 className="font-display text-xl font-bold text-foreground">{data.diseaseName}</h3>
              <p className="text-muted-foreground text-sm mt-1">Disease detected with AI analysis</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Badge variant="outline" className={sev.className}>
              <ThermometerSun className="h-3 w-3 mr-1" />
              {sev.label} Severity
            </Badge>
            <div className="flex items-center gap-2">
              <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center">
                <span className="text-sm font-bold text-primary-foreground">{data.confidence}%</span>
              </div>
              <span className="text-xs text-muted-foreground">Confidence</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Recommendation cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {cards.map((card, i) => (
          <motion.div
            key={card.key}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * (i + 1) }}
            className="rounded-xl border border-border bg-card p-5 shadow-card hover:shadow-elevated transition-shadow"
          >
            <div className="flex items-center gap-3 mb-3">
              <card.icon className={`h-5 w-5 ${card.color}`} />
              <h4 className="font-display font-semibold text-foreground">{card.title}</h4>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">{data[card.key]}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default DiagnosisResults;
