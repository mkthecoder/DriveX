import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Car, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/rentals", label: "Rent a Car" },
  { href: "/sales", label: "Buy a Car" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const isHeroPage = location.pathname === "/";

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isHeroPage
          ? "bg-transparent"
          : "bg-background/80 backdrop-blur-lg border-b border-border"
      )}
    >
      <div className="container mx-auto px-4">
        <nav className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link
            to="/"
            className={cn(
              "flex items-center gap-2 font-bold text-xl transition-colors",
              isHeroPage ? "text-hero-foreground" : "text-foreground"
            )}
          >
            <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center">
              <Car className="w-6 h-6 text-accent-foreground" />
            </div>
            <span>DriveX</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-accent",
                  location.pathname === link.href
                    ? "text-accent"
                    : isHeroPage
                    ? "text-hero-foreground/80"
                    : "text-muted-foreground"
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <Link to="/login">
              <Button
                variant={isHeroPage ? "heroOutline" : "ghost"}
                size="sm"
              >
                <User className="w-4 h-4 mr-2" />
                Login
              </Button>
            </Link>
            <Link to="/register">
              <Button variant="accent" size="sm">
                Get Started
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={cn(
              "md:hidden p-2 rounded-lg transition-colors",
              isHeroPage
                ? "text-hero-foreground hover:bg-hero-foreground/10"
                : "text-foreground hover:bg-muted"
            )}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>

        {/* Mobile Menu */}
        <div
          className={cn(
            "md:hidden overflow-hidden transition-all duration-300",
            isOpen ? "max-h-96 pb-6" : "max-h-0"
          )}
        >
          <div className="flex flex-col gap-4 pt-4 border-t border-border/20">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "text-sm font-medium py-2 transition-colors",
                  location.pathname === link.href
                    ? "text-accent"
                    : isHeroPage
                    ? "text-hero-foreground/80"
                    : "text-muted-foreground"
                )}
              >
                {link.label}
              </Link>
            ))}
            <div className="flex gap-3 pt-4">
              <Link to="/login" className="flex-1">
                <Button
                  variant={isHeroPage ? "heroOutline" : "outline"}
                  className="w-full"
                >
                  Login
                </Button>
              </Link>
              <Link to="/register" className="flex-1">
                <Button variant="accent" className="w-full">
                  Register
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
