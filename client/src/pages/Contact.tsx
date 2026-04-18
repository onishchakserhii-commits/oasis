import Header from "@/components/Header";
import MapView from "@/components/Map";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

export default function Contact() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden py-12 md:py-16 bg-light-beige">
        <div className="absolute top-0 right-0 w-64 h-64 organic-shape bg-accent opacity-10 -mr-32 -mt-32"></div>
        <div className="container relative z-10">
          <div className="text-center space-y-4">
            <p className="text-uppercase-small text-primary">Nous Trouver</p>
            <h1 className="text-4xl md:text-5xl text-foreground">Contact</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Visitez-nous ou contactez-nous pour toute question. Nous sommes heureux de vous servir!
            </p>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="section-padding">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Left: Contact Details */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-8">Informations de Contact</h2>
              </div>

              {/* Address */}
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary text-primary-foreground">
                    <MapPin className="w-6 h-6" />
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-1">Adresse</h3>
                  <p className="text-muted-foreground">Av des Alpes 51</p>
                  <p className="text-muted-foreground">1820 Montreux, Suisse</p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary text-primary-foreground">
                    <Phone className="w-6 h-6" />
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-1">Téléphone</h3>
                  <a href="tel:+41219633547" className="text-primary hover:text-accent transition-colors">
                    +41 21 963 35 47
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary text-primary-foreground">
                    <Mail className="w-6 h-6" />
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-1">Email</h3>
                  <a href="mailto:boulangerieloasismontreux@gmail.com" className="text-primary hover:text-accent transition-colors break-all">
                    boulangerieloasismontreux@gmail.com
                  </a>
                </div>
              </div>

              {/* Hours */}
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary text-primary-foreground">
                    <Clock className="w-6 h-6" />
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-1">Horaires d'Ouverture</h3>
                  <p className="text-muted-foreground">Lundi - Samedi: 07:00 - 18:00</p>
                  <p className="text-muted-foreground">Dimanche: Fermé</p>
                </div>
              </div>

              {/* CTA */}
              <div className="pt-8 border-t border-border">
                <a href="/reservations" className="btn-primary inline-block">
                  Réserver une Table
                </a>
              </div>
            </div>

            {/* Right: Map */}
            <div className="h-96 md:h-full min-h-96 rounded-lg overflow-hidden border border-border shadow-lg">
              <MapView
                initialCenter={{ lat: 46.4334, lng: 6.8127 }}
                initialZoom={15}
                onMapReady={(map) => {
                  new google.maps.marker.AdvancedMarkerElement({
                    map,
                    position: { lat: 46.4334, lng: 6.8127 },
                    title: "Boulangerie L'Oasis",
                  });
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Additional Info */}
      <section className="section-padding bg-light-beige">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground mb-8 text-center">Bienvenue à L'Oasis</h2>
            <p className="text-muted-foreground text-lg mb-6 text-center">
              Depuis plusieurs années, Boulangerie L'Oasis est le cœur gourmand de Montreux. Nous accueillons nos clients dans une ambiance chaleureuse, où chaque produit est préparé avec passion et dévouement.
            </p>
            <p className="text-muted-foreground text-lg text-center">
              Que vous cherchiez un pain artisanal, une pâtisserie délicate, une pizza savoureuse ou un sandwich savoureux, nous avons quelque chose pour vous. Venez nous découvrir!
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark-brown text-cream py-12 border-t border-border">
        <div className="container">
          <div className="text-center text-sm opacity-60">
            <p>&copy; 2026 Boulangerie L'Oasis. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
