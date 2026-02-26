import { ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const AccessDenied = () => (
  <div className="min-h-screen flex items-center justify-center bg-background">
    <div className="text-center animate-fade-in">
      <div className="h-20 w-20 rounded-2xl bg-destructive/10 flex items-center justify-center mx-auto mb-6">
        <ShieldAlert className="h-10 w-10 text-destructive" />
      </div>
      <h1 className="font-display text-3xl font-bold text-foreground mb-2">Access Denied</h1>
      <p className="text-muted-foreground mb-6">You don't have permission to view this page.</p>
      <Link to="/dashboard">
        <Button className="bg-gradient-hero text-primary-foreground hover:opacity-90">Return to Dashboard</Button>
      </Link>
    </div>
  </div>
);

export default AccessDenied;
