import { Link } from "wouter";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-light-beige mt-auto">
      <div className="container py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="font-bold text-foreground mb-4">À Propos</h3>
            <p className="text-sm text-muted-foreground">
              Boulangerie L'Oasis - Pains artisanaux, pâtisseries délicates et pizzas savoureuses depuis Montreux.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-foreground mb-4">Navigation</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/">
                  <a className="text-muted-foreground hover:text-primary transition-colors">
                    Accueil
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/menu">
                  <a className="text-muted-foreground hover:text-primary transition-colors">
                    Menu
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/reservations">
                  <a className="text-muted-foreground hover:text-primary transition-colors">
                    Réservations
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/contact">
                  <a className="text-muted-foreground hover:text-primary transition-colors">
                    Contact
                  </a>
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-bold text-foreground mb-4">Informations Légales</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/privacy">
                  <a className="text-muted-foreground hover:text-primary transition-colors">
                    Politique de Confidentialité
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/terms">
                  <a className="text-muted-foreground hover:text-primary transition-colors">
                    Conditions d'Utilisation
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/legal">
                  <a className="text-muted-foreground hover:text-primary transition-colors">
                    Mentions Légales
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/data-management">
                  <a className="text-muted-foreground hover:text-primary transition-colors">
                    Gestion des Données
                  </a>
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-foreground mb-4">Contact</h3>
            <div className="text-sm text-muted-foreground space-y-2">
              <p>
                <a
                  href="tel:+41219633547"
                  className="hover:text-primary transition-colors"
                >
                  +41 21 963 35 47
                </a>
              </p>
              <p>
                <a
                  href="mailto:boulangerieloasismontreux@gmail.com"
                  className="hover:text-primary transition-colors break-all"
                >
                  boulangerieloasismontreux@gmail.com
                </a>
              </p>
              <p>Av des Alpes 51</p>
              <p>1820 Montreux, Suisse</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © {currentYear} Boulangerie L'Oasis. Tous droits réservés.
          </p>
          <div className="flex gap-4 text-sm">
            <Link href="/legal">
              <a className="text-muted-foreground hover:text-primary transition-colors">
                Mentions Légales
              </a>
            </Link>
            <span className="text-muted-foreground">•</span>
            <Link href="/privacy">
              <a className="text-muted-foreground hover:text-primary transition-colors">
                Confidentialité
              </a>
            </Link>
            <span className="text-muted-foreground">•</span>
            <a
              href="#"
              onClick={() => localStorage.removeItem("cookie_consent")}
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              Gérer les Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
