import StatsCard from "@/components/StatsCard";
import { BarChart3, Users, ClipboardList, Sprout, TrendingUp } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie } from "recharts";

const AnalyticsPage = () => {
  return (
    <div className="animate-fade-in">
      <div className="mb-6">
        <h1 className="font-display text-3xl font-bold text-foreground">Analytics</h1>
        <p className="text-muted-foreground mt-1">Platform usage and diagnostic statistics</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatsCard title="Total Diagnoses" value="0" icon={ClipboardList} />
        <StatsCard title="Active Users" value="0" icon={Users} />
        <StatsCard title="Crops Monitored" value="0" icon={Sprout} />
        <StatsCard title="Avg Confidence" value="—" icon={TrendingUp} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-xl border border-border bg-card p-5 shadow-card">
          <h3 className="font-display font-semibold text-foreground mb-4">Monthly Diagnoses</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={[]}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(120 12% 85%)" />
              <XAxis dataKey="month" stroke="hsl(150 10% 45%)" fontSize={12} />
              <YAxis stroke="hsl(150 10% 45%)" fontSize={12} />
              <Tooltip />
              <Bar dataKey="diagnoses" fill="hsl(152 45% 28%)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded-xl border border-border bg-card p-5 shadow-card">
          <h3 className="font-display font-semibold text-foreground mb-4">Crop Distribution</h3>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={[]} cx="50%" cy="50%" innerRadius={60} outerRadius={100} dataKey="value" />
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage;
