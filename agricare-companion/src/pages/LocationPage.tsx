import { useState, useEffect } from "react";
import { MapPin, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

const LocationPage = () => {
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [manualLat, setManualLat] = useState("");
  const [manualLng, setManualLng] = useState("");
  const { toast } = useToast();

  const detectLocation = () => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const loc = { lat: pos.coords.latitude, lng: pos.coords.longitude };
          setLocation(loc);
          setManualLat(loc.lat.toFixed(6));
          setManualLng(loc.lng.toFixed(6));
          toast({ title: "Location detected" });
        },
        () => toast({ title: "Could not detect location", variant: "destructive" })
      );
    }
  };

  const handleManualUpdate = () => {
    const lat = parseFloat(manualLat);
    const lng = parseFloat(manualLng);
    if (!isNaN(lat) && !isNaN(lng)) {
      setLocation({ lat, lng });
      toast({ title: "Location updated" });
    }
  };

  return (
    <div className="max-w-2xl mx-auto animate-fade-in">
      <div className="mb-6">
        <h1 className="font-display text-3xl font-bold text-foreground">Location</h1>
        <p className="text-muted-foreground mt-1">Set your farm location for accurate weather and alerts</p>
      </div>

      <div className="space-y-6">
        <Button onClick={detectLocation} className="w-full h-14 text-base bg-gradient-hero hover:opacity-90 text-primary-foreground gap-2">
          <Navigation className="h-5 w-5" /> Auto-detect Location
        </Button>

        {location && (
          <div className="rounded-xl border border-border bg-card p-5 shadow-card">
            <div className="flex items-center gap-3 mb-3">
              <MapPin className="h-5 w-5 text-primary" />
              <span className="font-medium text-foreground">Current Location</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Latitude: {location.lat.toFixed(6)} | Longitude: {location.lng.toFixed(6)}
            </p>
            {/* Map placeholder */}
            <div className="mt-4 h-64 rounded-lg bg-muted flex items-center justify-center text-muted-foreground text-sm">
              Interactive map placeholder — connect Mapbox or Leaflet
            </div>
          </div>
        )}

        <div className="rounded-xl border border-border bg-card p-5 shadow-card space-y-4">
          <h3 className="font-display font-semibold text-foreground">Manual Override</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Latitude</Label>
              <Input value={manualLat} onChange={(e) => setManualLat(e.target.value)} placeholder="-17.8292" />
            </div>
            <div className="space-y-2">
              <Label>Longitude</Label>
              <Input value={manualLng} onChange={(e) => setManualLng(e.target.value)} placeholder="31.0522" />
            </div>
          </div>
          <Button variant="outline" onClick={handleManualUpdate} className="w-full">Update Location</Button>
        </div>
      </div>
    </div>
  );
};

export default LocationPage;
