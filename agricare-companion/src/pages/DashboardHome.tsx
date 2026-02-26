import { useAuth } from "@/contexts/AuthContext";
import StatsCard from "@/components/StatsCard";
import WeatherWidget from "@/components/WeatherWidget";
import AlertsPanel from "@/components/AlertsPanel";
import { Link } from "react-router-dom";
import { Upload, ClipboardList, Sprout, Bell, Users, BarChart3, CheckCircle, Clock } from "lucide-react";

const FarmerHome = () => (
  <div className="space-y-6">
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatsCard title="Total Diagnoses" value={0} subtitle="This month" icon={ClipboardList} />
      <StatsCard title="Active Alerts" value={0} subtitle="Requires attention" icon={Bell} />
      <StatsCard title="Crops Monitored" value={0} icon={Sprout} />
      <StatsCard title="Health Score" value="—" subtitle="Overall crop health" icon={CheckCircle} />
    </div>
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-bold text-foreground">Quick Actions</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link to="/dashboard/diagnose" className="rounded-xl border border-border bg-card p-6 shadow-card hover:shadow-elevated transition-all group">
            <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
              <Upload className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-display font-semibold text-foreground mb-1">New Diagnosis</h3>
            <p className="text-sm text-muted-foreground">Upload a crop image for AI analysis</p>
          </Link>
          <Link to="/dashboard/results" className="rounded-xl border border-border bg-card p-6 shadow-card hover:shadow-elevated transition-all group">
            <div className="h-12 w-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
              <ClipboardList className="h-6 w-6 text-accent" />
            </div>
            <h3 className="font-display font-semibold text-foreground mb-1">View Results</h3>
            <p className="text-sm text-muted-foreground">Check past diagnosis history</p>
          </Link>
        </div>
        <div>
          <h2 className="font-display text-xl font-bold text-foreground mb-4">Recent Alerts</h2>
          <AlertsPanel limit={3} />
        </div>
      </div>
      <div>
        <WeatherWidget />
      </div>
    </div>
  </div>
);

const AgronomistHome = () => (
  <div className="space-y-6">
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatsCard title="Pending Cases" value={0} icon={Clock} />
      <StatsCard title="Reviewed Today" value={0} icon={CheckCircle} />
      <StatsCard title="Total Cases" value={0} subtitle="This month" icon={ClipboardList} />
      <StatsCard title="Farmers Helped" value={0} icon={Users} />
    </div>
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2">
        <h2 className="font-display text-xl font-bold text-foreground mb-4">Recent Alerts</h2>
        <AlertsPanel limit={4} />
      </div>
      <WeatherWidget />
    </div>
  </div>
);

const AdminHome = () => (
  <div className="space-y-6">
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatsCard title="Total Users" value={0} icon={Users} />
      <StatsCard title="Diagnoses Today" value={0} icon={ClipboardList} />
      <StatsCard title="Active Alerts" value={0} icon={Bell} />
      <StatsCard title="System Health" value="—" icon={BarChart3} />
    </div>
    <h2 className="font-display text-xl font-bold text-foreground">Recent Alerts</h2>
    <AlertsPanel />
  </div>
);

const DashboardHome = () => {
  const { user } = useAuth();

  return (
    <div className="animate-fade-in">
      <div className="mb-6">
        <h1 className="font-display text-3xl font-bold text-foreground">
          Welcome back, {user?.name?.split(" ")[0]}
        </h1>
        <p className="text-muted-foreground mt-1">
          Here's what's happening with your {user?.role === "admin" ? "platform" : "crops"} today.
        </p>
      </div>
      {user?.role === "farmer" && <FarmerHome />}
      {user?.role === "agronomist" && <AgronomistHome />}
      {user?.role === "admin" && <AdminHome />}
    </div>
  );
};

export default DashboardHome;
