import { useState } from "react";
import { Link, useLocation } from "wouter";
import { ShoppingBag, Trash2, Plus, Minus, ArrowLeft, CheckCircle } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { useAdmin } from "@/lib/admin-context";
import { formatPrice } from "@/lib/store";
import type { Order } from "@/lib/store";

type Step = "cart" | "checkout" | "success";

export default function CarritoPage() {
  const { items, removeItem, updateQuantity, clearCart, total } = useCart();
  const { addOrder } = useAdmin();
  const [, setLocation] = useLocation();
  const [step, setStep] = useState<Step>("cart");
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  function validate() {
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = "Nombre requerido";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) errs.email = "Email inválido";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function handleOrder() {
    if (!validate()) return;
    const order: Order = {
      id: `ORD-${Date.now().toString().slice(-4)}`,
      customer: form.name,
      email: form.email,
      phone: form.phone || undefined,
      items: [...items],
      total,
      status: "Pendiente",
      date: new Date().toISOString().split("T")[0],
    };
    addOrder(order);
    clearCart();
    setStep("success");
  }

  if (step === "success") {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <div className="bg-green-50 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
          <CheckCircle size={48} className="text-green-500" />
        </div>
        <h1 className="text-2xl font-bold text-foreground mb-3">¡Pedido Confirmado!</h1>
        <p className="text-muted-foreground leading-relaxed mb-8">
          Gracias por tu compra. Estamos preparando tu pedido con mucho cariño. Te enviaremos un correo de confirmación a la brevedad.
        </p>
        <button onClick={() => setLocation("/")} className="bg-primary text-primary-foreground font-semibold px-8 py-3 rounded-xl hover:opacity-90 transition-opacity">
          Volver al Inicio
        </button>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <ShoppingBag size={64} className="mx-auto text-muted-foreground/40 mb-4" />
        <h1 className="text-2xl font-bold text-foreground mb-2">Tu Carrito está Vacío</h1>
        <p className="text-muted-foreground mb-6">Descubrí nuestra colección exclusiva de productos sublimados y estampados.</p>
        <Link href="/catalogo">
          <button className="bg-primary text-primary-foreground font-semibold px-6 py-3 rounded-xl hover:opacity-90 transition-opacity">
            Ver Catálogo
          </button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold text-foreground mb-8">
        {step === "cart" ? "Carrito" : "Datos para el Pedido"}
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          {step === "cart" ? (
            <div className="space-y-4">
              {items.map(item => (
                <div key={item.product.id} className="flex gap-4 bg-card border border-card-border rounded-xl p-4">
                  <img src={item.product.imageUrl} alt={item.product.name} className="w-20 h-20 object-cover rounded-lg bg-muted shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-foreground line-clamp-1">{item.product.name}</p>
                    <p className="text-sm text-muted-foreground">{item.product.category}</p>
                    <p className="font-bold text-primary mt-1">{formatPrice(item.product.price)}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <button onClick={() => updateQuantity(item.product.id, item.quantity - 1)} className="p-1 rounded-md border border-border hover:bg-muted transition-colors">
                        <Minus size={14} />
                      </button>
                      <span className="text-sm font-medium w-6 text-center">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)} className="p-1 rounded-md border border-border hover:bg-muted transition-colors">
                        <Plus size={14} />
                      </button>
                      <button onClick={() => removeItem(item.product.id)} className="ml-auto p-1.5 text-destructive hover:bg-destructive/10 rounded-md transition-colors">
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-card border border-card-border rounded-xl p-6 space-y-5">
              <h2 className="font-semibold text-lg text-foreground">Información de Contacto</h2>
              <div>
                <label className="text-sm font-medium text-foreground block mb-1.5">Nombre completo *</label>
                <input
                  type="text"
                  placeholder="Tu nombre"
                  value={form.name}
                  onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  className={`w-full px-3 py-2.5 border rounded-lg bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring ${errors.name ? "border-destructive" : "border-border"}`}
                />
                {errors.name && <p className="text-destructive text-xs mt-1">{errors.name}</p>}
              </div>
              <div>
                <label className="text-sm font-medium text-foreground block mb-1.5">Correo electrónico *</label>
                <input
                  type="email"
                  placeholder="tu@email.com"
                  value={form.email}
                  onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                  className={`w-full px-3 py-2.5 border rounded-lg bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring ${errors.email ? "border-destructive" : "border-border"}`}
                />
                {errors.email && <p className="text-destructive text-xs mt-1">{errors.email}</p>}
              </div>
              <div>
                <label className="text-sm font-medium text-foreground block mb-1.5">Teléfono / WhatsApp (Opcional)</label>
                <input
                  type="tel"
                  placeholder="+54 9 11 1234-5678"
                  value={form.phone}
                  onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                  className="w-full px-3 py-2.5 border border-border rounded-lg bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>

              <div className="border-t border-border pt-4">
                <h3 className="font-semibold text-foreground mb-3">Tu Pedido</h3>
                {items.map(item => (
                  <div key={item.product.id} className="flex justify-between text-sm py-1 text-muted-foreground">
                    <span>{item.product.name} x{item.quantity}</span>
                    <span>{formatPrice(item.product.price * item.quantity)}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="space-y-4">
          <div className="bg-card border border-card-border rounded-xl p-5">
            <h2 className="font-semibold text-foreground mb-4">Resumen del Pedido</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal</span>
                <span>{formatPrice(total)}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Envío</span>
                <span>A coordinar</span>
              </div>
              <div className="border-t border-border pt-2 mt-2 flex justify-between font-bold text-foreground text-base">
                <span>Total</span>
                <span className="text-primary">{formatPrice(total)}</span>
              </div>
            </div>

            {step === "cart" ? (
              <button
                onClick={() => setStep("checkout")}
                className="w-full bg-primary text-primary-foreground font-semibold py-3 rounded-xl mt-4 hover:opacity-90 transition-opacity"
              >
                Continuar
              </button>
            ) : (
              <div className="space-y-2 mt-4">
                <button onClick={handleOrder} className="w-full bg-primary text-primary-foreground font-semibold py-3 rounded-xl hover:opacity-90 transition-opacity">
                  Confirmar Pedido
                </button>
                <button onClick={() => setStep("cart")} className="w-full flex items-center justify-center gap-2 border border-border text-foreground py-2.5 rounded-xl hover:bg-muted transition-colors text-sm">
                  <ArrowLeft size={14} />
                  Volver
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
