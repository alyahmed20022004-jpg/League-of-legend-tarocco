import { Link, useLocation } from "react-router";
import { Swords, Home, Users, BarChart3 } from "lucide-react";

export function Header() {
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <header className="sticky top-0 z-50 bg-black/95 backdrop-blur-sm border-b-2 border-amber-600/20">
      <nav className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-gradient-to-br from-amber-600 to-yellow-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
              <Swords className="w-6 h-6 text-black" />
            </div>
            <span className="text-xl font-black bg-gradient-to-r from-amber-400 to-yellow-300 bg-clip-text text-transparent">
              LEAGUE OF LEGENDS
            </span>
          </Link>

          {/* Navigation */}
          <div className="flex items-center gap-2">
            <Link
              to="/"
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-all ${
                isActive("/")
                  ? "bg-amber-600 text-black"
                  : "text-gray-400 hover:text-amber-400 hover:bg-zinc-800"
              }`}
            >
              <Home className="w-5 h-5" />
              <span className="hidden sm:inline">Home</span>
            </Link>

            <Link
              to="/champions"
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-all ${
                isActive("/champions") || location.pathname.startsWith("/champions/")
                  ? "bg-amber-600 text-black"
                  : "text-gray-400 hover:text-amber-400 hover:bg-zinc-800"
              }`}
            >
              <Users className="w-5 h-5" />
              <span className="hidden sm:inline">Campioni</span>
            </Link>

            <Link
              to="/stats"
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-all ${
                isActive("/stats")
                  ? "bg-amber-600 text-black"
                  : "text-gray-400 hover:text-amber-400 hover:bg-zinc-800"
              }`}
            >
              <BarChart3 className="w-5 h-5" />
              <span className="hidden sm:inline">Statistiche</span>
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}
