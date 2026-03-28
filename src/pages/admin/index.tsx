import { useState } from "react";
import { Package, ShoppingBag, TrendingUp, LogOut, Edit2, Trash2, Plus, X, Save } from "lucide-react";
import { useAdmin } from "@/lib/admin-context";
import { formatPrice } from "@/lib/store";
import type { Product, OrderStatus } from "@/lib/store";
import AdminLoginPage from "./login";

type Tab = "dashboard" | "productos" | "pedidos";

const STATUS_COLORS: Record<OrderStatus, string> = {
  Pendiente: "bg-yellow-100 text-yellow-700",
  Pagado: "bg-blue-100 text-blue-700",
  Enviado: "bg-purple-100 text-purple-700",
  Entregado: "bg-green-100 text-green-700",
  Cancelado: "bg-red-100 text-red-700",
};

const EMPTY_PRODUCT: Omit<Product, "id"> = {
  name: "",
  description: "",
  price: 0,
  category: "Tazas",
  stock: 0,
  imageUrl: "",
  featured: false,
};

export default function AdminPage() {
  const { isLoggedIn, logout, products, addProduct, updateProduct, deleteProduct, orders, updateOrderStatus } = useAdmin();
  const [tab, setTab] = useState<Tab>("dashboard");
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [addingProduct, setAddingProduct] = useState(false);
  const [newProduct, setNewProduct] = useState<Omit<Product, "id">>(EMPTY_PRODUCT);

  if (!isLoggedIn) return <AdminLoginPage />;

  const totalRevenue = orders.filter(o => o.status !== "Cancelado").reduce((s, o) => s + o.total, 0);

  function saveEdit() {
    if (editingProduct) {
      updateProduct(editingProduct);
      setEditingProduct(null);
    }
  }

  function handleAdd() {
    addProduct(newProduct);
    setNewProduct(EMPTY_PRODUCT);
    setAddingProduct(false);
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-foreground">Panel Administrativo</h1>
        <button onClick={logout} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
          <LogOut size={15} />
          Cerrar sesión
        </button>
      </div>

      <div className="flex gap-2 border-b border-border mb-8 overflow-x-auto">
        {([["dashboard", "Dashboard"], ["productos", "Productos"], ["pedidos", "Pedidos"]] as [Tab, string][]).map(([t, label]) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-5 py-2.5 text-sm font-medium border-b-2 -mb-px transition-colors whitespace-nowrap ${tab === t ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"}`}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === "dashboard" && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { icon: ShoppingBag, label: "Pedidos", value: orders.length, color: "text-blue-500", bg: "bg-blue-50" },
              { icon: Package, label: "Productos", value: products.length, color: "text-primary", bg: "bg-primary/10" },
              { icon: TrendingUp, label: "Ingresos", value: formatPrice(totalRevenue), color: "text-green-500", bg: "bg-green-50" },
            ].map(card => (
              <div key={card.label} className="bg-card border border-card-border rounded-xl p-5">
                <div className={`${card.bg} w-10 h-10 rounded-xl flex items-center justify-center mb-3`}>
                  <card.icon size={20} className={card.color} />
                </div>
                <p className="text-2xl font-bold text-foreground">{card.value}</p>
                <p className="text-sm text-muted-foreground">{card.label}</p>
              </div>
            ))}
          </div>

          <div>
            <h2 className="font-semibold text-lg text-foreground mb-4">Pedidos Recientes</h2>
            <div className="bg-card border border-card-border rounded-xl overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-muted/50 border-b border-border">
                  <tr>
                    {["N° Pedido", "Cliente", "Fecha", "Estado", "Total"].map(h => (
                      <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {orders.length === 0 ? (
                    <tr><td colSpan={5} className="px-4 py-8 text-center text-muted-foreground">Sin pedidos recientes.</td></tr>
                  ) : orders.slice(0, 5).map(order => (
                    <tr key={order.id} className="hover:bg-muted/20 transition-colors">
                      <td className="px-4 py-3 font-mono text-xs font-medium">{order.id}</td>
                      <td className="px-4 py-3">{order.customer}</td>
                      <td className="px-4 py-3 text-muted-foreground">{order.date}</td>
                      <td className="px-4 py-3">
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${STATUS_COLORS[order.status]}`}>{order.status}</span>
                      </td>
                      <td className="px-4 py-3 font-semibold">{formatPrice(order.total)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {tab === "productos" && (
        <div>
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-semibold text-lg text-foreground">Productos</h2>
            <button onClick={() => setAddingProduct(true)} className="flex items-center gap-2 bg-primary text-primary-foreground text-sm font-medium px-4 py-2 rounded-xl hover:opacity-90 transition-opacity">
              <Plus size={15} />
              Nuevo Producto
            </button>
          </div>

          {addingProduct && (
            <div className="bg-card border border-card-border rounded-xl p-5 mb-4 space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="font-semibold text-foreground">Nuevo Producto</h3>
                <button onClick={() => setAddingProduct(false)}><X size={18} className="text-muted-foreground" /></button>
              </div>
              <ProductForm product={newProduct} onChange={setNewProduct} />
              <div className="flex gap-2 pt-2">
                <button onClick={handleAdd} className="flex items-center gap-1.5 bg-primary text-primary-foreground text-sm px-4 py-2 rounded-lg hover:opacity-90 transition-opacity">
                  <Save size={14} /> Guardar
                </button>
                <button onClick={() => setAddingProduct(false)} className="text-sm px-4 py-2 rounded-lg border border-border hover:bg-muted transition-colors">Cancelar</button>
              </div>
            </div>
          )}

          <div className="bg-card border border-card-border rounded-xl overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-muted/50 border-b border-border">
                <tr>
                  {["Nombre", "Categoría", "Precio", "Stock", "Acciones"].map(h => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {products.map(product => (
                  editingProduct?.id === product.id ? (
                    <tr key={product.id} className="bg-muted/20">
                      <td colSpan={5} className="px-4 py-4">
                        <ProductForm product={editingProduct} onChange={setEditingProduct as any} />
                        <div className="flex gap-2 mt-3">
                          <button onClick={saveEdit} className="flex items-center gap-1.5 bg-primary text-primary-foreground text-xs px-3 py-1.5 rounded-lg hover:opacity-90">
                            <Save size={12} /> Guardar
                          </button>
                          <button onClick={() => setEditingProduct(null)} className="text-xs px-3 py-1.5 rounded-lg border border-border hover:bg-muted">Cancelar</button>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    <tr key={product.id} className="hover:bg-muted/20 transition-colors">
                      <td className="px-4 py-3 font-medium text-foreground">{product.name}</td>
                      <td className="px-4 py-3 text-muted-foreground">{product.category}</td>
                      <td className="px-4 py-3 font-semibold text-primary">{formatPrice(product.price)}</td>
                      <td className="px-4 py-3 text-muted-foreground">{product.stock}</td>
                      <td className="px-4 py-3">
                        <div className="flex gap-2">
                          <button onClick={() => setEditingProduct(product)} className="p-1.5 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors">
                            <Edit2 size={14} />
                          </button>
                          <button onClick={() => deleteProduct(product.id)} className="p-1.5 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-lg transition-colors">
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === "pedidos" && (
        <div>
          <h2 className="font-semibold text-lg text-foreground mb-4">Pedidos</h2>
          {orders.length === 0 ? (
            <p className="text-muted-foreground text-center py-12">No hay pedidos registrados.</p>
          ) : (
            <div className="space-y-4">
              {orders.map(order => (
                <div key={order.id} className="bg-card border border-card-border rounded-xl p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                    <div>
                      <span className="font-mono text-xs text-muted-foreground">{order.id}</span>
                      <p className="font-semibold text-foreground">{order.customer}</p>
                      <p className="text-xs text-muted-foreground">{order.email} · {order.date}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <select
                        value={order.status}
                        onChange={e => updateOrderStatus(order.id, e.target.value as OrderStatus)}
                        className={`text-xs px-3 py-1.5 rounded-full font-medium border-none focus:ring-2 focus:ring-ring cursor-pointer ${STATUS_COLORS[order.status]}`}
                      >
                        {(["Pendiente", "Pagado", "Enviado", "Entregado", "Cancelado"] as OrderStatus[]).map(s => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                      <span className="font-bold text-primary">{formatPrice(order.total)}</span>
                    </div>
                  </div>
                  <div className="border-t border-border pt-3 space-y-1.5">
                    {order.items.map(item => (
                      <div key={item.product.id} className="flex justify-between text-sm text-muted-foreground">
                        <span>{item.product.name} x{item.quantity}</span>
                        <span>{formatPrice(item.product.price * item.quantity)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function ProductForm({ product, onChange }: { product: Omit<Product, "id"> & { id?: number }; onChange: (p: any) => void }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
      {[
        { key: "name", label: "Nombre", type: "text", placeholder: "Nombre del producto" },
        { key: "price", label: "Precio ($)", type: "number", placeholder: "0" },
        { key: "stock", label: "Stock", type: "number", placeholder: "0" },
        { key: "imageUrl", label: "URL de Imagen", type: "text", placeholder: "https://..." },
      ].map(field => (
        <div key={field.key}>
          <label className="text-xs font-medium text-muted-foreground block mb-1">{field.label}</label>
          <input
            type={field.type}
            placeholder={field.placeholder}
            value={(product as any)[field.key]}
            onChange={e => onChange({ ...product, [field.key]: field.type === "number" ? Number(e.target.value) : e.target.value })}
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
      ))}
      <div>
        <label className="text-xs font-medium text-muted-foreground block mb-1">Categoría</label>
        <select
          value={product.category}
          onChange={e => onChange({ ...product, category: e.target.value })}
          className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
        >
          {["Tazas", "Remeras", "Almohadas", "Otros"].map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label className="text-xs font-medium text-muted-foreground block mb-1">Descripción</label>
        <textarea
          rows={2}
          value={product.description}
          onChange={e => onChange({ ...product, description: e.target.value })}
          className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring resize-none"
        />
      </div>
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          id="featured"
          checked={product.featured}
          onChange={e => onChange({ ...product, featured: e.target.checked })}
          className="rounded border-border"
        />
        <label htmlFor="featured" className="text-sm text-foreground">Producto Destacado</label>
      </div>
    </div>
  );
}
