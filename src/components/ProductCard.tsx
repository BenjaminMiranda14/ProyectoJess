import { Link } from "wouter";
import { ShoppingCart, Star } from "lucide-react";
import type { Product } from "@/lib/store";
import { formatPrice } from "@/lib/store";
import { useCart } from "@/lib/cart-context";
import { useToast } from "@/hooks/use-toast";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const { toast } = useToast();

  function handleAddToCart(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    if (product.stock === 0) return;
    addItem(product);
    toast({ title: "Agregado al carrito", description: product.name });
  }

  return (
    <Link href={`/producto/${product.id}`}>
      <div className="group bg-card rounded-xl border border-card-border overflow-hidden hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5 cursor-pointer">
        <div className="relative overflow-hidden aspect-square bg-muted">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {product.featured && (
            <span className="absolute top-2 left-2 bg-primary text-primary-foreground text-xs font-semibold px-2 py-1 rounded-full flex items-center gap-1">
              <Star size={10} fill="currentColor" />
              Destacado
            </span>
          )}
          {product.stock === 0 && (
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <span className="bg-white text-foreground text-sm font-semibold px-3 py-1 rounded-full">Sin stock</span>
            </div>
          )}
        </div>

        <div className="p-4">
          <span className="text-xs text-muted-foreground uppercase tracking-wide">{product.category}</span>
          <h3 className="font-semibold text-foreground mt-0.5 line-clamp-2 leading-snug">{product.name}</h3>
          <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{product.description}</p>

          <div className="flex items-center justify-between mt-3">
            <span className="font-bold text-primary text-lg">{formatPrice(product.price)}</span>
            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className="flex items-center gap-1.5 bg-primary text-primary-foreground text-sm font-medium px-3 py-1.5 rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ShoppingCart size={14} />
              Agregar
            </button>
          </div>

          {product.stock > 0 && product.stock <= 5 && (
            <p className="text-xs text-destructive mt-1.5">¡Solo {product.stock} en stock!</p>
          )}
        </div>
      </div>
    </Link>
  );
}
