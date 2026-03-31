import { useState } from "react";
import { Link } from "react-router";
import { champions, roles } from "../data/champions";
import { Search, Filter } from "lucide-react";

export function Champions() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRole, setSelectedRole] = useState("Tutti");

  const filteredChampions = champions.filter((champion) => {
    const matchesSearch = champion.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         champion.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = selectedRole === "Tutti" || champion.role === selectedRole;
    return matchesSearch && matchesRole;
  });

  const getDifficultyText = (difficulty: number) => {
    if (difficulty === 1) return "Facile";
    if (difficulty === 2) return "Medio";
    return "Difficile";
  };

  const getDifficultyColor = (difficulty: number) => {
    if (difficulty === 1) return "text-green-400";
    if (difficulty === 2) return "text-yellow-400";
    return "text-red-400";
  };

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-black mb-4 bg-gradient-to-r from-amber-400 to-yellow-300 bg-clip-text text-transparent">
            CAMPIONI
          </h1>
          <p className="text-xl text-gray-400">
            Scegli il tuo campione e domina la Landa degli Evocatori
          </p>
        </div>

        {/* Filters */}
        <div className="mb-8 space-y-4">
          {/* Search Bar */}
          <div className="relative max-w-xl mx-auto">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Cerca campione..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-zinc-800 border-2 border-amber-600/20 focus:border-amber-600 rounded-lg pl-12 pr-4 py-3 text-white outline-none transition-all"
            />
          </div>

          {/* Role Filter */}
          <div className="flex items-center justify-center gap-2 flex-wrap">
            <Filter className="w-5 h-5 text-amber-400" />
            {roles.map((role) => (
              <button
                key={role}
                onClick={() => setSelectedRole(role)}
                className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                  selectedRole === role
                    ? "bg-amber-600 text-black"
                    : "bg-zinc-800 text-gray-400 hover:bg-zinc-700"
                }`}
              >
                {role}
              </button>
            ))}
          </div>
        </div>

        {/* Champions Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredChampions.map((champion) => (
            <Link
              key={champion.id}
              to={`/champions/${champion.id}`}
              className="group relative bg-zinc-800 rounded-lg overflow-hidden border-2 border-amber-600/20 hover:border-amber-600 transition-all transform hover:scale-105"
            >
              {/* Champion Image */}
              <div className="aspect-square overflow-hidden">
                <img
                  src={champion.image}
                  alt={champion.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
              </div>

              {/* Champion Info */}
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <h3 className="text-2xl font-black text-amber-400 mb-1">
                  {champion.name}
                </h3>
                <p className="text-sm text-gray-300 mb-2">{champion.title}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs bg-amber-600/20 text-amber-400 px-2 py-1 rounded">
                    {champion.role}
                  </span>
                  <span className={`text-xs font-semibold ${getDifficultyColor(champion.difficulty)}`}>
                    {getDifficultyText(champion.difficulty)}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* No Results */}
        {filteredChampions.length === 0 && (
          <div className="text-center py-20">
            <p className="text-2xl text-gray-400">
              Nessun campione trovato
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
