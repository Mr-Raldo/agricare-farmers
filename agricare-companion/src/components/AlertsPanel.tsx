import { AlertTriangle, Bug, CloudRain, Info } from "lucide-react";
import { motion } from "framer-motion";

interface Alert {
  id: string;
  type: "weather" | "disease" | "pest" | "info";
  title: string;
  message: string;
  time: string;
  read: boolean;
}

const typeConfig = {
  weather: { icon: CloudRain, color: "text-info", bg: "bg-info/10" },
  disease: { icon: AlertTriangle, color: "text-destructive", bg: "bg-destructive/10" },
  pest: { icon: Bug, color: "text-warning", bg: "bg-warning/10" },
  info: { icon: Info, color: "text-primary", bg: "bg-primary/10" },
};

const AlertsPanel = ({ alerts = [], limit }: { alerts?: Alert[]; limit?: number }) => {
  const displayed = limit ? alerts.slice(0, limit) : alerts;

  if (displayed.length === 0) {
    return (
      <div className="rounded-xl border border-border bg-card p-6 text-center text-sm text-muted-foreground">
        No alerts at this time.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {displayed.map((alert, i) => {
        const config = typeConfig[alert.type];
        return (
          <motion.div
            key={alert.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            className={`flex gap-3 p-4 rounded-xl border border-border bg-card shadow-card ${
              !alert.read ? "ring-1 ring-primary/20" : ""
            }`}
          >
            <div className={`h-10 w-10 rounded-lg ${config.bg} flex items-center justify-center shrink-0`}>
              <config.icon className={`h-5 w-5 ${config.color}`} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <p className="font-medium text-foreground text-sm">{alert.title}</p>
                {!alert.read && <span className="h-2 w-2 rounded-full bg-primary shrink-0" />}
              </div>
              <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">{alert.message}</p>
              <p className="text-xs text-muted-foreground/60 mt-1">{alert.time}</p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

export default AlertsPanel;
