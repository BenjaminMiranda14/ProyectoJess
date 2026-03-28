import { useRoute, Link } from "wouter";
import { ArrowLeft, ShoppingCart, Shield, Truck, Star } from "lucide-react";
import { useAdmin } from "@/lib/admin-context";
import { useCart } from "@/lib/cart-context";
import { useToast } from "@/hooks/use-toast";
import { formatPrice } from "@/lib/store";
import ProductCard from "@/components/ProductCard";

export default function ProductoPage() {
  const [, params] = useRoute("/producto/:id");
  const { products } = useAdmin();
  const { addItem } = useCart();
  const { toast } = useToast();

  const product = products.find(p => p.id === Number(params?.id));
  const related = products.filter(p => p.id !== product?.id && p.category === product?.category).slice(0, 3);

  if (!product) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <p className="text-muted-foreground text-lg">Producto no encontrado.</p>
        <Link href="/catalogo">
          <button className="mt-4 text-primary hover:underline text-sm">Volver al catálogo</button>
        </Link>
      </div>
    );
  }

  function handleAdd() {
    if (product!.stock === 0) return;
    addItem(product!);
    toast({ title: "Agregado al carrito", description: product!.name });
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <Link href="/catalogo" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6">
        <ArrowLeft size={16} />
        Volver al catálogo
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="aspect-square rounded-2xl overflow-hidden bg-muted">
          <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
        </div>

        <div>
          <span className="text-xs text-muted-foreground uppercase tracking-wider">{product.category}</span>
          {product.featured && (
            <span className="ml-2 inline-flex items-center gap-1 bg-primary/10 text-primary text-xs font-medium px-2 py-0.5 rounded-full">
              <Star size={10} fill="currentColor" />
              Destacado
            </span>
          )}
          <h1 className="text-2xl md:text-3xl font-bold text-foreground mt-2">{product.name}</h1>
          <p className="text-3xl font-bold text-primary mt-3">{formatPrice(product.price)}</p>

          <p className="text-muted-foreground mt-4 leading-relaxed">{product.description}</p>

          {product.stock > 0 && product.stock <= 5 && (
            <p className="text-destructive text-sm mt-3">¡Solo {product.stock} unidades disponibles!</p>
          )}
          {product.stock === 0 && (
            <p className="text-destructive text-sm mt-3">Sin stock disponible</p>
          )}

          <button
            onClick={handleAdd}
            disabled={product.stock === 0}
            className="flex items-center gap-2 w-full justify-center bg-primary text-primary-foreground font-semibold px-6 py-3 rounded-xl mt-6 hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ShoppingCart size={18} />
            Agregar al Carrito
          </button>

          <div className="grid grid-cols-2 gap-3 mt-6">
            <div className="flex items-center gap-2 bg-muted/50 rounded-xl p-3">
              <Shield size={16} className="text-primary shrink-0" />
              <div>
                <p className="text-xs font-semibold text-foreground">Calidad Garantizada</p>
                <p className="text-xs text-muted-foreground">Materiales premium y durables.</p>
              </div>
            </div>
            <div className="flex items-center gap-2 bg-muted/50 rounded-xl p-3">
              <Truck size={16} className="text-primary shrink-0" />
              <div>
                <p className="text-xs font-semibold text-foreground">Envío a Todo el País</p>
                <p className="text-xs text-muted-foreground">Despachamos con cuidado.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-foreground mb-6">También te puede gustar</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {related.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      )}
    </div>
  );
}
