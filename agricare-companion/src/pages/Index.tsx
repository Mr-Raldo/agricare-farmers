import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Leaf, Shield, Zap, Upload, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import heroFarm from "@/assets/hero-farm.jpg";

const features = [
  { icon: Upload, title: "AI Crop Diagnosis", description: "Upload an image and get instant disease detection with treatment plans." },
  { icon: Zap, title: "Real-time Alerts", description: "Stay ahead with weather, pest, and disease outbreak notifications." },
  { icon: Shield, title: "Expert Support", description: "Connect with agronomists for professional recommendations." },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Nav */}
      <nav className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="container mx-auto flex items-center justify-between h-16 px-4">
          <div className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-lg bg-gradient-hero flex items-center justify-center">
              <Leaf className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="font-display text-xl font-bold text-foreground">AgriCare AI</span>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/login">
              <Button variant="ghost">Sign In</Button>
            </Link>
            <Link to="/register">
              <Button className="bg-gradient-hero text-primary-foreground hover:opacity-90">Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroFarm} alt="Agricultural landscape" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/40" />
        </div>
        <div className="container mx-auto px-4 py-24 lg:py-36 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-2xl"
          >
            <h1 className="font-display text-5xl lg:text-6xl font-bold text-foreground leading-tight">
              Smart Agriculture<br />
              <span className="text-gradient-hero">Powered by AI</span>
            </h1>
            <p className="text-lg text-muted-foreground mt-6 max-w-lg">
              Instant crop disease detection for Tobacco, Tomato, and Capsicum. Get AI-powered treatment recommendations in seconds.
            </p>
            <div className="flex flex-wrap gap-4 mt-8">
              <Link to="/register">
                <Button size="lg" className="h-14 px-8 text-base bg-gradient-hero text-primary-foreground hover:opacity-90 gap-2">
                  Start Diagnosing <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
              <Link to="/login">
                <Button size="lg" variant="outline" className="h-14 px-8 text-base">
                  Sign In
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl font-bold text-foreground">How It Works</h2>
          <p className="text-muted-foreground mt-2">Three simple steps to healthier crops</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="rounded-xl border border-border bg-card p-8 shadow-card text-center hover:shadow-elevated transition-shadow"
            >
              <div className="h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-5">
                <f.icon className="h-7 w-7 text-primary" />
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-2">{f.title}</h3>
              <p className="text-muted-foreground text-sm">{f.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="container mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Leaf className="h-5 w-5 text-primary" />
            <span className="font-display font-bold text-foreground">AgriCare AI</span>
          </div>
          <p className="text-sm text-muted-foreground">© 2026 AgriCare AI. Protecting crops with intelligence.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
