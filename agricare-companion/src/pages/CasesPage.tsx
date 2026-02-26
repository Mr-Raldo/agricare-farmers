import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Eye, MessageSquare, CheckCircle, Clock, Filter } from "lucide-react";
import { motion } from "framer-motion";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

interface CaseItem {
  id: string;
  farmer: string;
  crop: string;
  disease: string;
  date: string;
  status: "pending" | "reviewed" | "resolved";
  image: string;
  symptoms: string;
}

const statusConfig = {
  pending: { label: "Pending", className: "bg-warning/10 text-warning border-warning/20" },
  reviewed: { label: "Reviewed", className: "bg-info/10 text-info border-info/20" },
  resolved: { label: "Resolved", className: "bg-success/10 text-success border-success/20" },
};

const CasesPage = () => {
  const [filter, setFilter] = useState("all");
  const [cases, setCases] = useState<CaseItem[]>([]);

  const filtered = filter === "all" ? cases : cases.filter((c) => c.crop.toLowerCase() === filter);

  const updateStatus = (id: string, status: CaseItem["status"]) => {
    setCases((prev) => prev.map((c) => (c.id === id ? { ...c, status } : c)));
  };

  return (
    <div className="animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="font-display text-3xl font-bold text-foreground">Cases</h1>
          <p className="text-muted-foreground mt-1">Review and manage farmer diagnostic submissions</p>
        </div>
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-muted-foreground" />
          <Select value={filter} onValueChange={setFilter}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Crops</SelectItem>
              <SelectItem value="tobacco">Tobacco</SelectItem>
              <SelectItem value="tomato">Tomato</SelectItem>
              <SelectItem value="capsicum">Capsicum</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-border bg-card p-8 text-center text-sm text-muted-foreground">
          No cases found.
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((c, i) => {
            const sConfig = statusConfig[c.status];
            return (
              <motion.div
                key={c.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="rounded-xl border border-border bg-card p-5 shadow-card"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-display font-semibold text-foreground">{c.disease}</h3>
                      <Badge variant="outline" className={sConfig.className}>{sConfig.label}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {c.farmer} · {c.crop} · {c.date}
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">{c.symptoms}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="outline" size="sm" className="gap-1">
                          <Eye className="h-4 w-4" /> View
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-lg">
                        <DialogHeader>
                          <DialogTitle className="font-display">{c.disease}</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div className="h-48 bg-muted rounded-lg flex items-center justify-center text-muted-foreground text-sm">
                            Crop image placeholder
                          </div>
                          <div>
                            <p className="text-sm font-medium text-foreground">Symptoms</p>
                            <p className="text-sm text-muted-foreground">{c.symptoms}</p>
                          </div>
                          <div className="space-y-2">
                            <p className="text-sm font-medium text-foreground">Add Recommendation</p>
                            <Textarea placeholder="Provide additional guidance..." rows={3} />
                            <Button className="bg-gradient-hero text-primary-foreground hover:opacity-90 gap-1">
                              <MessageSquare className="h-4 w-4" /> Send Recommendation
                            </Button>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                    {c.status === "pending" && (
                      <Button size="sm" variant="outline" onClick={() => updateStatus(c.id, "reviewed")} className="gap-1">
                        <CheckCircle className="h-4 w-4" /> Mark Reviewed
                      </Button>
                    )}
                    {c.status === "reviewed" && (
                      <Button size="sm" variant="outline" onClick={() => updateStatus(c.id, "resolved")} className="gap-1 text-success">
                        <CheckCircle className="h-4 w-4" /> Resolve
                      </Button>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default CasesPage;
