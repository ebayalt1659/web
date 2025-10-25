import { Navigation } from "@/components/Navigation";
import { Card } from "@/components/ui/card";
import { Shield, Zap, Globe } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-card">
      <Navigation />
      
      <main className="container mx-auto px-4 pt-24 pb-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-primary via-primary-glow to-accent bg-clip-text text-transparent">
              About Nexus Store
            </h1>
            <p className="text-muted-foreground text-lg">
              Your trusted source for premium digital products
            </p>
          </div>

          <Card className="p-8 mb-8 border-border/50 shadow-2xl">
            <div className="prose prose-invert max-w-none">
              <p className="text-lg text-foreground/90 leading-relaxed mb-6">
                Welcome to Nexus Store, where premium meets convenience. We specialize in delivering 
                high-quality digital products with instant delivery to customers worldwide.
              </p>
              
              <p className="text-lg text-foreground/90 leading-relaxed mb-6">
                Our mission is simple: provide exceptional digital goods with unparalleled service 
                and instant access. Every product in our catalog has been carefully curated to ensure 
                the highest quality standards.
              </p>
            </div>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="p-6 border-border/50 hover:shadow-[0_0_30px_hsl(var(--primary)/0.3)] transition-all duration-300">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Instant Delivery</h3>
              <p className="text-muted-foreground">
                Get your products immediately after purchase. No waiting, no delays.
              </p>
            </Card>

            <Card className="p-6 border-border/50 hover:shadow-[0_0_30px_hsl(var(--primary)/0.3)] transition-all duration-300">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Secure Payments</h3>
              <p className="text-muted-foreground">
                Multiple payment options including PayPal, crypto, and more.
              </p>
            </Card>

            <Card className="p-6 border-border/50 hover:shadow-[0_0_30px_hsl(var(--primary)/0.3)] transition-all duration-300">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center mb-4">
                <Globe className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Global Access</h3>
              <p className="text-muted-foreground">
                Available worldwide. Shop from anywhere, anytime.
              </p>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default About;