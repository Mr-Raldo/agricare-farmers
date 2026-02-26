import { Sprout } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { useState } from "react";

interface Crop {
  id: string;
  name: string;
  emoji: string;
  diseases: number;
  active: boolean;
}

const CropsPage = () => {
  const [cropList, setCropList] = useState<Crop[]>([]);

  const toggle = (id: string) => {
    setCropList((prev) => prev.map((c) => (c.id === id ? { ...c, active: !c.active } : c)));
  };

  return (
    <div className="animate-fade-in">
      <div className="mb-6">
        <h1 className="font-display text-3xl font-bold text-foreground">Crop Management</h1>
        <p className="text-muted-foreground mt-1">Configure supported crops and disease databases</p>
      </div>
      {cropList.length === 0 ? (
        <div className="rounded-xl border border-border bg-card p-8 text-center text-sm text-muted-foreground">
          No crops configured yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {cropList.map((crop) => (
            <div key={crop.id} className="rounded-xl border border-border bg-card p-6 shadow-card">
              <div className="flex items-center justify-between mb-4">
                <span className="text-4xl">{crop.emoji}</span>
                <Switch checked={crop.active} onCheckedChange={() => toggle(crop.id)} />
              </div>
              <h3 className="font-display text-xl font-bold text-foreground">{crop.name}</h3>
              <p className="text-sm text-muted-foreground mt-1">{crop.diseases} known diseases in database</p>
              <Badge variant="outline" className={crop.active ? "mt-3 bg-success/10 text-success border-success/20" : "mt-3"}>
                {crop.active ? "Active" : "Inactive"}
              </Badge>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CropsPage;
