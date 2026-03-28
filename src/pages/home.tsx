import { Link } from "wouter";
import { ArrowRight, Sparkles, Truck, Shield } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { useAdmin } from "@/lib/admin-context";

export default function HomePage() {
  const { products } = useAdmin();
  const featured = products.filter(p => p.featured).slice(0, 3);

  return (
    <div>
      <section
        className="relative min-h-[580px] flex items-center justify-center overflow-hidden"
        style={{ background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)" }}
      >
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: "url('/images/hero-bg.png')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-primary/20 text-primary-foreground border border-primary/30 rounded-full px-4 py-1.5 text-sm font-medium mb-6">
            <Sparkles size={14} />
            Nueva Colección 2025
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-4">
            Nuestra{" "}
            <span className="text-primary">Creación</span>
          </h1>
          <p className="text-lg text-white/80 mb-8 max-w-xl mx-auto leading-relaxed">
            Productos de sublimaje y estampados de calidad premium. Diseños únicos para regalar, emprender o simplemente expresarte.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/catalogo">
              <button className="flex items-center gap-2 bg-primary text-primary-foreground font-semibold px-6 py-3 rounded-xl hover:opacity-90 transition-opacity">
                Ver Catálogo
                <ArrowRight size={18} />
              </button>
            </Link>
            <Link href="/contacto">
              <button className="flex items-center gap-2 bg-white/10 text-white border border-white/20 font-semibold px-6 py-3 rounded-xl hover:bg-white/20 transition-colors">
                Pedido Personalizado
              </button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-10 bg-muted/40 border-y border-border">
        <div className="max-w-5xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: Shield, title: "Calidad Garantizada", desc: "Materiales de primera y tintas de alta durabilidad en cada producto." },
            { icon: Truck, title: "Envío a Todo el País", desc: "Despachamos tu pedido con cuidado para que llegue perfecto." },
            { icon: Sparkles, title: "Diseños Únicos", desc: "Personalizamos cada pieza con tu idea favorita." },
          ].map(item => (
            <div key={item.title} className="flex items-start gap-4">
              <div className="bg-primary/10 rounded-xl p-3 shrink-0">
                <item.icon size={22} className="text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">{item.title}</h3>
                <p className="text-sm text-muted-foreground mt-0.5">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 max-w-6xl mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-foreground">
            Productos <span className="text-primary">Destacados</span>
          </h2>
          <p className="text-muted-foreground mt-2 max-w-xl mx-auto">
            Nuestras piezas más populares, elaboradas con dedicación y amor por el detalle.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="text-center mt-10">
          <Link href="/catalogo">
            <button className="flex items-center gap-2 mx-auto border border-primary text-primary font-semibold px-6 py-3 rounded-xl hover:bg-primary hover:text-primary-foreground transition-colors">
              Ver Todo el Catálogo
              <ArrowRight size={18} />
            </button>
          </Link>
        </div>
      </section>

      <section className="py-16 bg-primary text-primary-foreground">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">¿Tenés una idea?</h2>
          <p className="text-primary-foreground/80 text-lg mb-8">
            Contactanos y diseñamos juntas el regalo o producto perfecto para vos o tu negocio. Pedidos personalizados con amor.
          </p>
          <Link href="/contacto">
            <button className="bg-white text-primary font-semibold px-8 py-3 rounded-xl hover:bg-white/90 transition-colors">
              Contactar Ahora
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}
