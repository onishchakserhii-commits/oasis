import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "wouter";

export default function Hero() {
  return (
    <section className="relative min-h-[600px] w-full overflow-hidden bg-gradient-to-b from-background via-background to-muted pt-20 pb-12 px-4 sm:px-6 lg:px-8">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Terracotta accent circle - top right */}
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
        {/* Gold accent circle - bottom left */}
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />
        {/* Olive accent - center */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-secondary/3 rounded-full blur-3xl" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Badge */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 backdrop-blur-sm">
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="text-sm font-medium text-accent">Artisan Boulangerie</span>
          </div>
        </div>

        {/* Main heading */}
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-center text-foreground leading-tight mb-6 tracking-tight">
          <span className="bg-gradient-to-r from-primary via-foreground to-primary bg-clip-text text-transparent">
            Mediterranean
          </span>
          <br />
          <span className="text-foreground">Crafted Flavors</span>
        </h1>

        {/* Subtitle */}
        <p className="text-center text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
          Every morning, we bake traditions into fresh pastries, artisan breads, and
          Mediterranean delicacies. Discover what makes Boulangerie Oasis extraordinary.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Link href="/menu">
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-base h-12 px-8 group"
            >
              Explore Menu
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
          <Link href="/reservations">
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-primary text-primary hover:bg-primary/5 font-semibold text-base h-12 px-8"
            >
              Make a Reservation
            </Button>
          </Link>
        </div>

        {/* Feature highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-16 pt-12 border-t border-border">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-4">
              <span className="text-2xl font-bold text-primary">🥐</span>
            </div>
            <h3 className="font-semibold text-foreground mb-2">Fresh Daily</h3>
            <p className="text-sm text-muted-foreground">
              Baked fresh every morning with premium Swiss ingredients
            </p>
          </div>

          <div className="text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-accent/10 mb-4">
              <span className="text-2xl font-bold text-accent">🌿</span>
            </div>
            <h3 className="font-semibold text-foreground mb-2">Organic & Artisan</h3>
            <p className="text-sm text-muted-foreground">
              Sourced from local farms, crafted with time-honored techniques
            </p>
          </div>

          <div className="text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-secondary/10 mb-4">
              <span className="text-2xl font-bold text-secondary">💚</span>
            </div>
            <h3 className="font-semibold text-foreground mb-2">Wellness Focused</h3>
            <p className="text-sm text-muted-foreground">
              Vegan, gluten-free, and nutritious options for every lifestyle
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
