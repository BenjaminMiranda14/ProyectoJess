import { useState, useMemo } from "react";
import { Search, X } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { useAdmin } from "@/lib/admin-context";
import type { Category } from "@/lib/store";

const CATEGORIES: Category[] = ["Todos", "Tazas", "Remeras", "Almohadas", "Otros"];

export default function CatalogoPage() {
  const { products } = useAdmin();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<Category>("Todos");

  const filtered = useMemo(() => {
    return products.filter(p => {
      const matchCat = category === "Todos" || p.category === category;
      const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [products, search, category]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-foreground">
          Catálogo
        </h1>
        <p className="text-muted-foreground mt-2 max-w-lg mx-auto">
          Productos de sublimaje y estampado elaborados con dedicación. Cada pieza tiene su historia.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            placeholder="Buscar productos..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 border border-border rounded-xl bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm"
          />
        </div>

        <div className="flex gap-2 flex-wrap">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                category === cat
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-muted-foreground mb-4">No se encontraron productos con esos filtros.</p>
          <button
            onClick={() => { setSearch(""); setCategory("Todos"); }}
            className="flex items-center gap-2 mx-auto text-primary hover:underline text-sm"
          >
            <X size={14} />
            Limpiar filtros
          </button>
        </div>
      ) : (
        <>
          <p className="text-sm text-muted-foreground mb-4">{filtered.length} producto{filtered.length !== 1 ? "s" : ""} encontrado{filtered.length !== 1 ? "s" : ""}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
