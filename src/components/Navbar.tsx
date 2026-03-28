import { useState } from "react";
  import { Link, useLocation } from "wouter";
  import { ShoppingCart, Menu, X, Shield } from "lucide-react";
  import { useCart } from "@/lib/cart-context";
  import { useAdmin } from "@/lib/admin-context";

  export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const { count } = useCart();
    const { isLoggedIn } = useAdmin();
    const [location] = useLocation();

    const navLinks = [
      { label: "Inicio", href: "/" },
      { label: "Catálogo", href: "/catalogo" },
      { label: "Contacto", href: "/contacto" },
    ];

    return (
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border shadow-sm">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <img src="/images/logo-icon.png" alt="Jess Creaciones" className="h-9 w-9 object-contain rounded-full" />
            <span className="font-bold text-lg text-foreground">
              Jess <span className="text-primary">Creaciones</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-primary ${location === link.href ? "text-primary" : "text-muted-foreground"}`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link href="/carrito" className="relative p-2 rounded-lg hover:bg-muted transition-colors">
              <ShoppingCart size={20} className="text-foreground" />
              {count > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {count > 9 ? "9+" : count}
                </span>
              )}
            </Link>

            {isLoggedIn && (
              <Link href="/admin" className="hidden md:flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors">
                <Shield size={14} />
                Admin
              </Link>
            )}

            <button
              className="md:hidden p-2 rounded-lg hover:bg-muted transition-colors"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="md:hidden border-t border-border bg-white px-4 py-4 flex flex-col gap-4">
            {navLinks.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-primary ${location === link.href ? "text-primary" : "text-foreground"}`}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            {isLoggedIn && (
              <Link href="/admin" className="flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors" onClick={() => setMenuOpen(false)}>
                <Shield size={14} />
                Portal Admin
              </Link>
            )}
          </div>
        )}
      </header>
    );
  }
  