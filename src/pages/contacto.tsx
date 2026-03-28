import { useState } from "react";
  import { Mail, Phone, Instagram, Facebook, Send, CheckCircle } from "lucide-react";

  const WHATSAPP_NUMBER = "5491100000000"; // Reemplazar con el número real de WhatsApp

  export default function ContactoPage() {
    const [sent, setSent] = useState(false);
    const [form, setForm] = useState({ name: "", email: "", message: "" });

    function handleSubmit(e: React.FormEvent) {
      e.preventDefault();
      const text = encodeURIComponent(
        `Hola Jess Creaciones! Soy ${form.name} (${form.email}).

${form.message}`
      );
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, "_blank");
      setSent(true);
    }

    return (
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-foreground">Contacto</h1>
          <p className="text-muted-foreground mt-2 max-w-lg mx-auto">
            ¿Tenés una idea o querés un pedido personalizado? ¡Escribinos!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div>
            {sent ? (
              <div className="text-center py-12">
                <CheckCircle size={48} className="mx-auto text-green-500 mb-4" />
                <h2 className="text-xl font-bold text-foreground mb-2">¡Mensaje Enviado!</h2>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Se abrió WhatsApp con tu mensaje. En breve te respondemos.
                </p>
                <button
                  onClick={() => { setSent(false); setForm({ name: "", email: "", message: "" }); }}
                  className="mt-6 text-sm text-primary hover:underline"
                >
                  Enviar otro mensaje
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="text-sm font-medium text-foreground block mb-1.5">Nombre</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                    placeholder="Tu nombre"
                    className="w-full px-4 py-2.5 border border-border rounded-xl bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground block mb-1.5">Email</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                    placeholder="tu@email.com"
                    className="w-full px-4 py-2.5 border border-border rounded-xl bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground block mb-1.5">Mensaje</label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                    placeholder="Contanos qué necesitás..."
                    className="w-full px-4 py-2.5 border border-border rounded-xl bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="flex items-center gap-2 bg-primary text-primary-foreground font-semibold px-6 py-3 rounded-xl hover:opacity-90 transition-opacity"
                >
                  <Send size={16} />
                  Enviar por WhatsApp
                </button>
              </form>
            )}
          </div>

          <div className="space-y-6">
            <div>
              <h2 className="font-semibold text-lg text-foreground mb-4">Información de Contacto</h2>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="bg-primary/10 w-10 h-10 rounded-xl flex items-center justify-center shrink-0">
                    <Phone size={18} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">WhatsApp</p>
                    <a
                      href={`https://wa.me/${WHATSAPP_NUMBER}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-foreground hover:text-primary"
                    >
                      Escribinos al WhatsApp
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="bg-primary/10 w-10 h-10 rounded-xl flex items-center justify-center shrink-0">
                    <Mail size={18} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Email</p>
                    <a href="mailto:jess.creaciones@gmail.com" className="text-sm font-medium text-foreground hover:text-primary">
                      jess.creaciones@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="bg-primary/10 w-10 h-10 rounded-xl flex items-center justify-center shrink-0">
                    <Instagram size={18} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Instagram</p>
                    <a
                      href="https://instagram.com/jesscreaciones"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-foreground hover:text-primary"
                    >
                      @jesscreaciones
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="bg-primary/10 w-10 h-10 rounded-xl flex items-center justify-center shrink-0">
                    <Facebook size={18} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Facebook</p>
                    <a
                      href="https://facebook.com/jesscreaciones"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-foreground hover:text-primary"
                    >
                      Jess Creaciones
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-primary/5 border border-primary/20 rounded-xl p-5">
              <h3 className="font-semibold text-foreground mb-2">Pedidos Personalizados</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                ¿Tenés una foto o diseño especial? Podemos sublimar cualquier imagen en tazas, remeras, almohadas y más. Consultanos sin compromiso.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }
  