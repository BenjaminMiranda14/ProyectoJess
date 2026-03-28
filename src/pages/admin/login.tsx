import { useState } from "react";
  import { Lock } from "lucide-react";
  import { useAdmin } from "@/lib/admin-context";

  export default function AdminLoginPage() {
    const { login } = useAdmin();
    const [user, setUser] = useState("");
    const [pass, setPass] = useState("");
    const [error, setError] = useState(false);

    function handleSubmit(e: React.FormEvent) {
      e.preventDefault();
      const ok = login(user, pass);
      if (!ok) setError(true);
    }

    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <div className="w-full max-w-sm">
          <div className="text-center mb-8">
            <div className="bg-primary/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Lock size={28} className="text-primary" />
            </div>
            <h1 className="text-2xl font-bold text-foreground">Panel Administrativo</h1>
            <p className="text-muted-foreground text-sm mt-1">Ingresá tus credenciales para acceder al panel de Jess Creaciones</p>
          </div>

          <form onSubmit={handleSubmit} className="bg-card border border-card-border rounded-2xl p-6 space-y-4">
            <div>
              <label className="text-sm font-medium text-foreground block mb-1.5">Usuario</label>
              <input
                type="text"
                required
                value={user}
                onChange={e => { setUser(e.target.value); setError(false); }}
                className={`w-full px-3 py-2.5 border rounded-xl bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring ${error ? "border-destructive" : "border-border"}`}
              />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground block mb-1.5">Contraseña</label>
              <input
                type="password"
                required
                value={pass}
                onChange={e => { setPass(e.target.value); setError(false); }}
                className={`w-full px-3 py-2.5 border rounded-xl bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring ${error ? "border-destructive" : "border-border"}`}
              />
            </div>
            {error && <p className="text-destructive text-sm text-center">Credenciales inválidas.</p>}
            <button type="submit" className="w-full bg-primary text-primary-foreground font-semibold py-3 rounded-xl hover:opacity-90 transition-opacity mt-2">
              Ingresar
            </button>
          </form>
        </div>
      </div>
    );
  }
  