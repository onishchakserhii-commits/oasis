import Header from "@/components/Header";
import { ArrowLeft, Trash2, Download } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";
import { trpc } from "@/lib/trpc";

export default function DataManagement() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error" | "">();
  const [loading, setLoading] = useState(false);

  const exportMutation = trpc.gdpr.exportData.useMutation();
  const deleteMutation = trpc.gdpr.deleteData.useMutation();

  const handleExportData = async () => {
    if (!email) {
      setMessage("Veuillez entrer votre adresse email");
      setMessageType("error");
      return;
    }
    setLoading(true);
    try {
      const result = await exportMutation.mutateAsync({ email });
      setMessage(result.message);
      setMessageType("success");
      setEmail("");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Erreur lors de la demande");
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteData = async () => {
    if (!email) {
      setMessage("Veuillez entrer votre adresse email");
      setMessageType("error");
      return;
    }
    if (!confirm("Êtes-vous sûr? Cette action est irréversible.")) return;
    setLoading(true);
    try {
      const result = await deleteMutation.mutateAsync({ email });
      setMessage(result.message);
      setMessageType("success");
      setEmail("");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Erreur lors de la suppression");
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      {/* Hero Section */}
      <section className="bg-light-beige py-12">
        <div className="container">
          <Link href="/">
            <a className="inline-flex items-center gap-2 text-primary hover:text-primary/80 mb-6">
              <ArrowLeft className="w-4 h-4" />
              Retour
            </a>
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground">
            Gestion des Données Personnelles
          </h1>
          <p className="text-muted-foreground mt-4">
            Exercez vos droits de confidentialité selon la FADP suisse
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding">
        <div className="container max-w-3xl space-y-8">
          <div className="bg-blue-50 border border-blue-200 p-6 rounded-lg">
            <h2 className="text-lg font-bold text-blue-900 mb-2">Vos Droits de Confidentialité</h2>
            <p className="text-blue-800">
              En vertu de la FADP (Loi fédérale suisse sur la protection des données), vous avez le droit de:
            </p>
            <ul className="text-blue-800 space-y-1 list-disc list-inside mt-3">
              <li>Accéder à vos données personnelles</li>
              <li>Exporter vos données dans un format lisible</li>
              <li>Demander la rectification de vos données</li>
              <li>Demander la suppression de vos données</li>
              <li>Vous opposer au traitement de vos données</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-foreground mb-6">Gérer Vos Données</h2>

            {/* Email Input */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-foreground mb-2">
                Adresse Email Associée à Votre Compte
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="exemple@email.com"
                className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <p className="text-sm text-muted-foreground mt-2">
                Entrez l'email utilisé pour vos réservations ou compte
              </p>
            </div>

            {/* Export Data */}
            <div className="bg-light-beige p-6 rounded-lg border border-border mb-6">
              <div className="flex items-start gap-4">
                <Download className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div className="flex-1">
                  <h3 className="font-bold text-foreground mb-2">Export Vos Données</h3>
                  <p className="text-muted-foreground mb-4">
                    Téléchargez une copie de toutes vos données personnelles stockées chez nous, y compris réservations, messages et profil utilisateur.
                  </p>
                  <button
                    onClick={handleExportData}
                    disabled={loading}
                    className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50"
                  >
                    {loading ? "Traitement..." : "Demander l'Export"}
                  </button>
                  <p className="text-xs text-muted-foreground mt-3">
                    Délai: 7 jours. Vous recevrez un email avec vos données.
                  </p>
                </div>
              </div>
            </div>

            {/* Delete Data */}
            <div className="bg-red-50 p-6 rounded-lg border border-red-200 mb-6">
              <div className="flex items-start gap-4">
                <Trash2 className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
                <div className="flex-1">
                  <h3 className="font-bold text-red-900 mb-2">Supprimer Tous Vos Données</h3>
                  <p className="text-red-800 mb-4">
                    Demandez la suppression complète de toutes vos données personnelles. Cette action est irréversible.
                  </p>
                  <button
                    onClick={handleDeleteData}
                    disabled={loading}
                    className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50"
                  >
                    {loading ? "Traitement..." : "Demander la Suppression"}
                  </button>
                  <p className="text-xs text-red-800 mt-3">
                    Délai: 7 jours. Une confirmation sera envoyée par email.
                  </p>
                </div>
              </div>
            </div>

            {/* Message */}
            {message && (
              <div className={`p-4 rounded-lg border ${
                messageType === "success" 
                  ? "bg-green-50 border-green-200" 
                  : "bg-red-50 border-red-200"
              }`}>
                <p className={`font-medium ${
                  messageType === "success" 
                    ? "text-green-800" 
                    : "text-red-800"
                }`}>
                  {message}
                </p>
              </div>
            )}
          </div>

          <div className="border-t border-border pt-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">Données que Nous Collectons</h2>
            <p className="text-muted-foreground mb-4">
              Nous conservons les données suivantes:
            </p>
            <ul className="text-muted-foreground space-y-2 list-disc list-inside">
              <li><strong>Informations de Compte:</strong> Nom, email, profil (si vous avez un compte)</li>
              <li><strong>Réservations:</strong> Nom, email, téléphone, date, heure, nombre de convives</li>
              <li><strong>Demandes de Traiteur:</strong> Informations de l'événement et des contacts</li>
              <li><strong>Messages de Chat:</strong> Historique des conversations avec notre chatbot</li>
              <li><strong>Données Techniques:</strong> Adresse IP, cookies, logs d'accès</li>
            </ul>
          </div>

          <div className="border-t border-border pt-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">Conservation des Données</h2>
            <p className="text-muted-foreground mb-4">
              Nous conservons vos données:
            </p>
            <ul className="text-muted-foreground space-y-2 list-disc list-inside">
              <li><strong>Réservations:</strong> 2 ans après la date de la réservation</li>
              <li><strong>Messages de Chat:</strong> 1 an après création</li>
              <li><strong>Demandes de Contact:</strong> 1 an après création</li>
              <li><strong>Logs Techniques:</strong> 90 jours</li>
            </ul>
          </div>

          <div className="bg-light-beige p-6 rounded-lg border border-border">
            <h3 className="font-bold text-foreground mb-2">Problèmes ou Questions?</h3>
            <p className="text-muted-foreground mb-4">
              Si vous rencontrez un problème ou avez des questions, contactez-nous:
            </p>
            <div className="text-muted-foreground space-y-1">
              <p><strong>Email:</strong> <a href="mailto:boulangerieloasismontreux@gmail.com" className="text-primary hover:underline">boulangerieloasismontreux@gmail.com</a></p>
              <p><strong>Téléphone:</strong> <a href="tel:+41219633547" className="text-primary hover:underline">+41 21 963 35 47</a></p>
            </div>
            <p className="text-muted-foreground mt-4 text-sm">
              Délai de réponse: 7 jours ouvrables
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
