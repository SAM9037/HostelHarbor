import { Facebook, Twitter, Instagram, Globe, IndianRupee } from "lucide-react";

const footerSections = [
  {
    title: "Support",
    links: [
      { label: "Help Center", href: "#" },
      { label: "Safety information", href: "#" },
      { label: "Cancellation options", href: "#" },
      { label: "Report a concern", href: "#" },
    ],
  },
  {
    title: "Community",
    links: [
      { label: "StayEasy.org", href: "#" },
      { label: "Hosting resources", href: "#" },
      { label: "Community forum", href: "#" },
      { label: "Referrals", href: "#" },
    ],
  },
  {
    title: "Hosting",
    links: [
      { label: "Try hosting", href: "#" },
      { label: "AirCover for Hosts", href: "#" },
      { label: "Explore hosting resources", href: "#" },
      { label: "Visit our community forum", href: "#" },
    ],
  },
  {
    title: "StayEasy",
    links: [
      { label: "Newsroom", href: "#" },
      { label: "Learn about new features", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Investors", href: "#" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-muted mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="font-semibold text-foreground mb-4" data-testid={`text-footer-${section.title.toLowerCase()}`}>
                {section.title}
              </h3>
              <ul className="space-y-3 text-sm text-muted-foreground">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <a 
                      href={link.href} 
                      className="hover:text-foreground transition-colors"
                      data-testid={`link-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        <div className="border-t border-border mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-6 text-sm text-muted-foreground mb-4 md:mb-0">
              <span data-testid="text-copyright">© 2024 StayEasy, Inc.</span>
              <a 
                href="#" 
                className="hover:text-foreground transition-colors"
                data-testid="link-privacy"
              >
                Privacy
              </a>
              <a 
                href="#" 
                className="hover:text-foreground transition-colors"
                data-testid="link-terms"
              >
                Terms
              </a>
              <a 
                href="#" 
                className="hover:text-foreground transition-colors"
                data-testid="link-sitemap"
              >
                Sitemap
              </a>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Globe size={16} />
                <span data-testid="text-language">English (IN)</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <IndianRupee size={16} />
                <span data-testid="text-currency">INR</span>
              </div>
              <div className="flex space-x-3">
                <a 
                  href="#" 
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  data-testid="link-facebook"
                >
                  <Facebook size={16} />
                </a>
                <a 
                  href="#" 
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  data-testid="link-twitter"
                >
                  <Twitter size={16} />
                </a>
                <a 
                  href="#" 
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  data-testid="link-instagram"
                >
                  <Instagram size={16} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
