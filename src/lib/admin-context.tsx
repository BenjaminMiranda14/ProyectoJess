import { createContext, useContext, useState, useEffect, ReactNode } from "react";
  import { INITIAL_PRODUCTS, INITIAL_ORDERS } from "./store";
  import type { Product, Order, OrderStatus } from "./store";

  interface AdminContextType {
    isLoggedIn: boolean;
    login: (user: string, pass: string) => boolean;
    logout: () => void;
    products: Product[];
    addProduct: (p: Omit<Product, "id">) => void;
    updateProduct: (p: Product) => void;
    deleteProduct: (id: number) => void;
    orders: Order[];
    addOrder: (o: Order) => void;
    updateOrderStatus: (id: string, status: OrderStatus) => void;
  }

  const AdminContext = createContext<AdminContextType | null>(null);

  function loadFromStorage<T>(key: string, fallback: T): T {
    try {
      const stored = localStorage.getItem(key);
      return stored ? JSON.parse(stored) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveToStorage<T>(key: string, value: T): void {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // ignore
    }
  }

  export function AdminProvider({ children }: { children: ReactNode }) {
    const [isLoggedIn, setIsLoggedIn] = useState(() =>
      localStorage.getItem("jess_admin_session") === "true"
    );
    const [products, setProducts] = useState<Product[]>(() =>
      loadFromStorage("jess_products", INITIAL_PRODUCTS)
    );
    const [orders, setOrders] = useState<Order[]>(() =>
      loadFromStorage("jess_orders", INITIAL_ORDERS)
    );

    useEffect(() => {
      saveToStorage("jess_products", products);
    }, [products]);

    useEffect(() => {
      saveToStorage("jess_orders", orders);
    }, [orders]);

    function login(user: string, pass: string): boolean {
      const validUser = atob("YmVuamF0ZWFtbw==");
      const validPass = atob("R3JhbmF0ZTE0");
      if (user === validUser && pass === validPass) {
        setIsLoggedIn(true);
        localStorage.setItem("jess_admin_session", "true");
        return true;
      }
      return false;
    }

    function logout() {
      setIsLoggedIn(false);
      localStorage.removeItem("jess_admin_session");
    }

    function addProduct(p: Omit<Product, "id">) {
      const id = Math.max(0, ...products.map(pr => pr.id)) + 1;
      setProducts(prev => [...prev, { ...p, id }]);
    }

    function updateProduct(p: Product) {
      setProducts(prev => prev.map(pr => pr.id === p.id ? p : pr));
    }

    function deleteProduct(id: number) {
      setProducts(prev => prev.filter(pr => pr.id !== id));
    }

    function addOrder(o: Order) {
      setOrders(prev => [o, ...prev]);
    }

    function updateOrderStatus(id: string, status: OrderStatus) {
      setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));
    }

    return (
      <AdminContext.Provider value={{ isLoggedIn, login, logout, products, addProduct, updateProduct, deleteProduct, orders, addOrder, updateOrderStatus }}>
        {children}
      </AdminContext.Provider>
    );
  }

  export function useAdmin() {
    const ctx = useContext(AdminContext);
    if (!ctx) throw new Error("useAdmin must be used within AdminProvider");
    return ctx;
  }
  