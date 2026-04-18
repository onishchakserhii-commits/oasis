import { useState } from "react";
import Header from "@/components/Header";
import { Mail, Phone, Users, Calendar } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { Link } from "wouter";

export default function Catering() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    eventDate: "",
    guestCount: "10",
    eventType: "other",
    message: "",
  });

  const [privacyConsent, setPrivacyConsent] = useState(false);

  const createCateringInquiry = trpc.catering.create.useMutation({
    onSuccess: () => {
      toast.success("Demande de traiteur envoyée! Nous vous contacterons bientôt.");
      setFormData({
        name: "",
        email: "",
        phone: "",
        eventDate: "",
        guestCount: "10",
        eventType: "other",
        message: "",
      });
      setPrivacyConsent(false);
    },
    onError: () => {
      toast.error("Erreur lors de l'envoi. Veuillez réessayer.");
    },
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!privacyConsent) {
      toast.error("Veuillez accepter la politique de confidentialité");
      return;
    }
    
    await createCateringInquiry.mutateAsync({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      eventDate: formData.eventDate,
      guestCount: parseInt(formData.guestCount),
      eventType: formData.eventType,
      message: formData.message,
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden py-12 md:py-16 bg-light-beige">
        <div className="absolute top-0 right-0 w-64 h-64 organic-shape bg-secondary opacity-10 -mr-32 -mt-32"></div>
        <div className="container relative z-10">
          <div className="text-center space-y-4">
            <p className="text-uppercase-small text-primary">Service Traiteur</p>
            <h1 className="text-4xl md:text-5xl text-foreground">Événements & Réceptions</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Laissez-nous catering votre événement spécial. Nous proposons des services de traiteur personnalisés pour tous les types d'occasions.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-padding">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Left: Information */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-4">Service Traiteur</h2>
                <p className="text-muted-foreground mb-6">
                  Boulangerie L'Oasis propose des services de traiteur pour vos événements, réceptions et occasions spéciales. Nous préparons des plateaux de pains, pâtisseries, sandwiches et pizzas adaptés à vos besoins.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-bold text-foreground">Ce que nous offrons:</h3>
                <ul className="space-y-3">
                  {[
                    "Plateaux de pains artisanaux variés",
                    "Sélection de pâtisseries et desserts",
                    "Sandwiches personnalisés",
                    "Pizzas fraîches préparées sur commande",
                    "Boissons et café",
                    "Service adapté à votre budget et nombre d'invités",
                  ].map((item, idx) => (
                    <li key={idx} className="flex gap-3">
                      <span className="text-primary font-bold">✓</span>
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-light-beige rounded-lg p-6 border border-border">
                <h3 className="font-semibold text-foreground mb-3">Délais de Commande</h3>
                <p className="text-sm text-muted-foreground">
                  Pour les commandes de traiteur, nous recommandons de nous contacter au moins 3-5 jours à l'avance pour garantir la meilleure qualité et disponibilité.
                </p>
              </div>
            </div>

            {/* Right: Form */}
            <div>
              <form onSubmit={handleSubmit} className="bg-white rounded-lg p-8 border border-border shadow-sm">
                <h3 className="text-2xl font-bold text-foreground mb-6">Demande de Devis</h3>

                {/* Name */}
                <div className="mb-4">
                  <label className="block text-sm font-semibold text-foreground mb-2">Nom Complet *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-border rounded-lg bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Jean Dupont"
                  />
                </div>

                {/* Email */}
                <div className="mb-4">
                  <label className="block text-sm font-semibold text-foreground mb-2">Email *</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full pl-10 pr-4 py-3 border border-border rounded-lg bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="jean@example.com"
                    />
                  </div>
                </div>

                {/* Phone */}
                <div className="mb-4">
                  <label className="block text-sm font-semibold text-foreground mb-2">Téléphone *</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full pl-10 pr-4 py-3 border border-border rounded-lg bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="+41 21 963 35 47"
                    />
                  </div>
                </div>

                {/* Event Date */}
                <div className="mb-4">
                  <label className="block text-sm font-semibold text-foreground mb-2">Date de l'Événement *</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <input
                      type="date"
                      name="eventDate"
                      value={formData.eventDate}
                      onChange={handleChange}
                      required
                      className="w-full pl-10 pr-4 py-3 border border-border rounded-lg bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                </div>

                {/* Guest Count */}
                <div className="mb-4">
                  <label className="block text-sm font-semibold text-foreground mb-2">Nombre d'Invités *</label>
                  <div className="relative">
                    <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <input
                      type="number"
                      name="guestCount"
                      value={formData.guestCount}
                      onChange={handleChange}
                      required
                      min="1"
                      className="w-full pl-10 pr-4 py-3 border border-border rounded-lg bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="10"
                    />
                  </div>
                </div>

                {/* Event Type */}
                <div className="mb-4">
                  <label className="block text-sm font-semibold text-foreground mb-2">Type d'Événement *</label>
                  <select
                    name="eventType"
                    value={formData.eventType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-border rounded-lg bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="corporate">Événement Professionnel</option>
                    <option value="wedding">Mariage</option>
                    <option value="birthday">Anniversaire</option>
                    <option value="meeting">Réunion</option>
                    <option value="other">Autre</option>
                  </select>
                </div>

                {/* Message */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-foreground mb-2">Message (Optionnel)</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-3 border border-border rounded-lg bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                    placeholder="Détails supplémentaires, préférences, régimes alimentaires..."
                  />
                </div>

                {/* Privacy Consent */}
                <div className="mb-6 p-4 bg-light-beige rounded-lg border border-border">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={privacyConsent}
                      onChange={(e) => setPrivacyConsent(e.target.checked)}
                      className="mt-1 w-4 h-4 rounded border-border accent-primary"
                    />
                    <span className="text-sm text-muted-foreground">
                      J'accepte la{" "}
                      <Link href="/privacy">
                        <a className="text-primary hover:underline font-medium">
                          politique de confidentialité
                        </a>
                      </Link>
                      {" "}et{" "}
                      <Link href="/terms">
                        <a className="text-primary hover:underline font-medium">
                          conditions d'utilisation
                        </a>
                      </Link>
                      {" "}de Boulangerie L'Oasis *
                    </span>
                  </label>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={createCateringInquiry.isPending || !privacyConsent}
                  className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {createCateringInquiry.isPending ? "Envoi..." : "Envoyer la Demande"}
                </button>

                <p className="text-xs text-muted-foreground text-center mt-4">
                  * Champs obligatoires. Nous vous contacterons sous peu.
                </p>
              </form>
            </div>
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
