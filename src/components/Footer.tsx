import { Link } from "wouter";
import { Instagram, Facebook, Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-foreground text-background mt-16">
      <div className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <img src="/images/logo-icon.png" alt="Jess Creaciones" className="h-8 w-8 object-contain rounded-full" />
            <span className="font-bold text-lg">Jess Creaciones</span>
          </div>
          <p className="text-sm text-background/70 leading-relaxed">
            Productos personalizados de sublimación y estampados con calidad premium. Transformamos tus ideas en piezas únicas.
          </p>
          <div className="flex gap-3 mt-4">
            <a href="#" className="p-2 rounded-full bg-background/10 hover:bg-background/20 transition-colors">
              <Instagram size={18} />
            </a>
            <a href="#" className="p-2 rounded-full bg-background/10 hover:bg-background/20 transition-colors">
              <Facebook size={18} />
            </a>
          </div>
        </div>

        <div>
          <h3 className="font-semibold mb-4">Navegación</h3>
          <ul className="space-y-2 text-sm text-background/70">
            <li><Link href="/" className="hover:text-background transition-colors">Inicio</Link></li>
            <li><Link href="/catalogo" className="hover:text-background transition-colors">Catálogo</Link></li>
            <li><Link href="/catalogo?categoria=Tazas" className="hover:text-background transition-colors">Tazas Sublimadas</Link></li>
            <li><Link href="/catalogo?categoria=Remeras" className="hover:text-background transition-colors">Remeras Estampadas</Link></li>
            <li><Link href="/catalogo?categoria=Almohadas" className="hover:text-background transition-colors">Almohadas</Link></li>
            <li><Link href="/contacto" className="hover:text-background transition-colors">Pedidos Personalizados</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-4">Contacto</h3>
          <ul className="space-y-3 text-sm text-background/70">
            <li className="flex items-center gap-2">
              <Mail size={15} />
              <a href="mailto:hola@jesscreaciones.com" className="hover:text-background transition-colors">hola@jesscreaciones.com</a>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={15} />
              <a href="tel:+5491112345678" className="hover:text-background transition-colors">+54 9 11 28299821</a>
            </li>
            <li className="flex items-center gap-2">
              <MapPin size={15} />
              <span>Buenos Aires, Argentina</span>
            </li>
          </ul>
          <div className="mt-4 text-xs text-background/50 space-y-1">
            <Link href="#" className="block hover:text-background/70 transition-colors">Política de Privacidad</Link>
            <Link href="#" className="block hover:text-background/70 transition-colors">Términos y Condiciones</Link>
            <Link href="#" className="block hover:text-background/70 transition-colors">Envíos y Devoluciones</Link>
          </div>
        </div>
      </div>
      <div className="border-t border-background/10 py-4 text-center text-xs text-background/40">
        © {new Date().getFullYear()} Jess Creaciones. Todos los derechos reservados.
      </div>
    </footer>
  );
}
