import { Outlet } from "react-router";
import { Header } from "./Header";

export function Layout() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      <main>
        <Outlet />
      </main>
      <footer className="bg-zinc-900 border-t-2 border-amber-600/20 py-8 px-4 mt-20">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-400">
            © 2026 League of Legends Fan App. Tutti i diritti riservati.
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Questo è un progetto fan-made non affiliato con Riot Games.
          </p>
        </div>
      </footer>
    </div>
  );
}
