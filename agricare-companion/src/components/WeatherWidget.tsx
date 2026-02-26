import { Cloud, Droplets, Sun, Wind } from "lucide-react";

const WeatherWidget = () => {
  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display font-semibold text-foreground">Weather</h3>
        <span className="text-xs text-muted-foreground">Your location</span>
      </div>
      <div className="flex items-center gap-4 mb-4">
        <Sun className="h-12 w-12 text-accent" />
        <div>
          <p className="text-3xl font-bold text-foreground">—</p>
          <p className="text-sm text-muted-foreground">Unavailable</p>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-3">
        {[
          { icon: Droplets, label: "Humidity", value: "—" },
          { icon: Wind, label: "Wind", value: "—" },
          { icon: Cloud, label: "Rain", value: "—" },
        ].map((item) => (
          <div key={item.label} className="text-center p-2 rounded-lg bg-muted/50">
            <item.icon className="h-4 w-4 mx-auto text-muted-foreground mb-1" />
            <p className="text-xs text-muted-foreground">{item.label}</p>
            <p className="text-sm font-medium text-foreground">{item.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WeatherWidget;
