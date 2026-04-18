import Header from "@/components/Header";
import Hero from "@/components/Hero";
import SmartMenu from "@/components/SmartMenu";
import { MapPin, Clock, Users, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <Hero />

      {/* Menu Preview Section */}
      <section className="w-full py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">
              Découvrez Notre Sélection
            </p>
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
              Menu Méditerranéen Premium
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Des pâtisseries artisanales aux plats savoureux, explorez notre sélection culinaire
            </p>
          </div>

          <SmartMenu />

          <div className="text-center mt-12">
            <Link href="/menu">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-base h-12 px-8">
                Voir le Menu Complet
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section className="w-full py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent to-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
              Pourquoi Boulangerie Oasis?
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Award,
                title: "Qualité Premium",
                description: "Ingrédients suisses de première qualité, sélectionnés avec soin",
              },
              {
                icon: Clock,
                title: "Frais Chaque Jour",
                description: "Boulangerie ouverte chaque matin pour vous offrir le meilleur",
              },
              {
                icon: Users,
                title: "Savoir-faire Artisanal",
                description: "Recettes traditionnelles transmises et perfectionnées au fil des ans",
              },
              {
                icon: MapPin,
                title: "Localisation Idéale",
                description: "Av des Alpes 51, Montreux - Facile d'accès",
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="bg-background rounded-xl border border-border/50 p-6 hover:shadow-lg transition-shadow text-center">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 mb-4">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="font-bold text-foreground mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary via-primary to-accent text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="space-y-4">
            <h2 className="text-4xl sm:text-5xl font-bold">Prêt à Nous Rejoindre?</h2>
            <p className="text-lg opacity-90">
              Réservez une table, découvrez notre menu complet ou contactez-nous pour en savoir plus
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/menu">
              <Button size="lg" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 font-semibold">
                Explorer le Menu
              </Button>
            </Link>
            <Link href="/reservations">
              <Button size="lg" variant="outline" className="border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10 font-semibold">
                Réserver une Table
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Info Footer */}
      <section className="w-full py-12 px-4 sm:px-6 lg:px-8 bg-background border-t border-border">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
            <div className="space-y-2">
              <Clock className="w-8 h-8 text-primary mx-auto" />
              <h3 className="font-bold text-foreground">Horaires</h3>
              <p className="text-sm text-muted-foreground">
                Lun-Sam: 07:00 - 18:00<br />
                Dimanche: Fermé
              </p>
            </div>
            <div className="space-y-2">
              <MapPin className="w-8 h-8 text-accent mx-auto" />
              <h3 className="font-bold text-foreground">Localisation</h3>
              <p className="text-sm text-muted-foreground">
                Av des Alpes 51<br />
                1820 Montreux
              </p>
            </div>
            <div className="space-y-2">
              <Users className="w-8 h-8 text-secondary mx-auto" />
              <h3 className="font-bold text-foreground">Contact</h3>
              <p className="text-sm text-muted-foreground">
                📞 +41 21 963 35 47<br />
                📧 boulangerieloasismontreux@gmail.com
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
