import { Link } from "react-router";

export function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-9xl font-black text-amber-400 mb-4">404</h1>
        <h2 className="text-3xl font-bold text-white mb-4">Pagina Non Trovata</h2>
        <p className="text-xl text-gray-400 mb-8">
          Sembra che ti sei perso nella Landa degli Evocatori...
        </p>
        <Link
          to="/"
          className="inline-block bg-gradient-to-r from-amber-600 to-yellow-600 hover:from-amber-500 hover:to-yellow-500 text-black px-8 py-4 rounded-lg font-bold text-lg transition-all transform hover:scale-105"
        >
          Torna alla Home
        </Link>
      </div>
    </div>
  );
}
