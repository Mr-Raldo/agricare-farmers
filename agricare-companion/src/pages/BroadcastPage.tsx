import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Megaphone, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const BroadcastPage = () => {
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [type, setType] = useState("info");
  const [target, setTarget] = useState("all");
  const { toast } = useToast();

  const handleSend = () => {
    if (!title || !message) {
      toast({ title: "Missing fields", description: "Please fill in all fields.", variant: "destructive" });
      return;
    }
    toast({ title: "Alert Broadcast", description: "Alert sent to all users successfully." });
    setTitle(""); setMessage("");
  };

  return (
    <div className="max-w-2xl mx-auto animate-fade-in">
      <div className="mb-6">
        <h1 className="font-display text-3xl font-bold text-foreground">Broadcast Alert</h1>
        <p className="text-muted-foreground mt-1">Send alerts to farmers and agronomists</p>
      </div>

      <div className="rounded-xl border border-border bg-card p-6 shadow-card space-y-5">
        <div className="h-14 w-14 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto">
          <Megaphone className="h-7 w-7 text-accent" />
        </div>

        <div className="space-y-2">
          <Label>Alert Title</Label>
          <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g., Heavy Rain Warning" className="h-12" />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Alert Type</Label>
            <Select value={type} onValueChange={setType}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="info">ℹ️ Information</SelectItem>
                <SelectItem value="weather">🌧️ Weather</SelectItem>
                <SelectItem value="disease">🦠 Disease</SelectItem>
                <SelectItem value="pest">🐛 Pest</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Target Audience</Label>
            <Select value={target} onValueChange={setTarget}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Users</SelectItem>
                <SelectItem value="farmers">Farmers Only</SelectItem>
                <SelectItem value="agronomists">Agronomists Only</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-2">
          <Label>Message</Label>
          <Textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Write your alert message..." rows={4} />
        </div>

        <Button onClick={handleSend} className="w-full h-12 bg-gradient-hero text-primary-foreground hover:opacity-90 gap-2">
          <Send className="h-4 w-4" /> Send Broadcast
        </Button>
      </div>
    </div>
  );
};

export default BroadcastPage;
