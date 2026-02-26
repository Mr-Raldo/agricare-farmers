import { useState } from "react";
import ImageUpload from "@/components/ImageUpload";
import DiagnosisResults, { DiagnosisData } from "@/components/DiagnosisResults";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MapPin, Loader2, Sparkles } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const API_BASE = "http://localhost:8001";

const DiagnosePage = () => {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [cropType, setCropType] = useState("");
  const [symptoms, setSymptoms] = useState("");
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<DiagnosisData | null>(null);
  const { toast } = useToast();

  const detectLocation = () => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
          toast({ title: "Location Detected", description: `${pos.coords.latitude.toFixed(4)}, ${pos.coords.longitude.toFixed(4)}` });
        },
        () => toast({ title: "Location Error", description: "Unable to detect location.", variant: "destructive" })
      );
    }
  };

  const handleSubmit = async () => {
    if (!selectedImage || !cropType) {
      toast({ title: "Missing Fields", description: "Please upload an image and select crop type.", variant: "destructive" });
      return;
    }
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("image", selectedImage);
      formData.append("crop_type", cropType);
      formData.append("symptoms", symptoms);
      if (location) formData.append("location", `${location.lat},${location.lng}`);

      const res = await fetch(`${API_BASE}/api/diagnose`, { method: "POST", body: formData });
      if (!res.ok) {
        const err = await res.json().catch(() => ({ detail: "Unknown error" }));
        throw new Error(err.detail || `Server error ${res.status}`);
      }
      const data = await res.json();
      setResults(data);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Failed to reach diagnosis server";
      toast({ title: "Diagnosis Failed", description: message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto animate-fade-in">
      <div className="mb-6">
        <h1 className="font-display text-3xl font-bold text-foreground">New Diagnosis</h1>
        <p className="text-muted-foreground mt-1">Upload a crop image and describe symptoms for AI analysis</p>
      </div>

      {!results ? (
        <div className="space-y-6">
          <ImageUpload selectedImage={selectedImage} onImageSelect={setSelectedImage} onRemove={() => setSelectedImage(null)} />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Crop Type</Label>
              <Select value={cropType} onValueChange={setCropType}>
                <SelectTrigger className="h-12">
                  <SelectValue placeholder="Select crop" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="tobacco">🍃 Tobacco</SelectItem>
                  <SelectItem value="tomato">🍅 Tomato</SelectItem>
                  <SelectItem value="capsicum">🌶️ Capsicum</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Location</Label>
              <Button type="button" variant="outline" onClick={detectLocation} className="w-full h-12 justify-start gap-2">
                <MapPin className="h-4 w-4" />
                {location ? `${location.lat.toFixed(4)}, ${location.lng.toFixed(4)}` : "Detect my location"}
              </Button>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Symptom Description (optional)</Label>
            <Textarea
              placeholder="Describe what you observe... e.g., yellowing leaves, spots, wilting"
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
              rows={3}
            />
          </div>

          <Button onClick={handleSubmit} disabled={loading} className="w-full h-14 text-lg bg-gradient-hero hover:opacity-90 text-primary-foreground gap-2">
            {loading ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" /> Analyzing...
              </>
            ) : (
              <>
                <Sparkles className="h-5 w-5" /> Submit for AI Diagnosis
              </>
            )}
          </Button>
        </div>
      ) : (
        <div className="space-y-6">
          <DiagnosisResults data={results} />
          <Button variant="outline" onClick={() => { setResults(null); setSelectedImage(null); setCropType(""); setSymptoms(""); }} className="w-full">
            Start New Diagnosis
          </Button>
        </div>
      )}
    </div>
  );
};

export default DiagnosePage;
