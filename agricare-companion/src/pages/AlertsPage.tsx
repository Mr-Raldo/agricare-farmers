import AlertsPanel from "@/components/AlertsPanel";

const AlertsPage = () => {
  return (
    <div className="animate-fade-in">
      <div className="mb-6">
        <h1 className="font-display text-3xl font-bold text-foreground">Alerts</h1>
        <p className="text-muted-foreground mt-1">Stay updated with weather, disease, and pest alerts</p>
      </div>
      <AlertsPanel />
    </div>
  );
};

export default AlertsPage;
