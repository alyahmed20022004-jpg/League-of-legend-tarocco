import { useParams, Link, Navigate } from "react-router";
import { champions } from "../data/champions";
import { ArrowLeft, Heart, Zap, Shield, Swords, Star } from "lucide-react";

export function ChampionDetail() {
  const { id } = useParams();
  const champion = champions.find((c) => c.id === id);

  if (!champion) {
    return <Navigate to="/champions" replace />;
  }

  const getDifficultyText = (difficulty: number) => {
    if (difficulty === 1) return "Facile";
    if (difficulty === 2) return "Medio";
    return "Difficile";
  };

  const getDifficultyStars = (difficulty: number) => {
    return Array.from({ length: 3 }, (_, i) => (
      <Star
        key={i}
        className={`w-5 h-5 ${
          i < difficulty ? "fill-amber-400 text-amber-400" : "text-gray-600"
        }`}
      />
    ));
  };

  return (
    <div className="min-h-screen pb-12">
      {/* Hero Section with Champion Image */}
      <div className="relative h-[500px] overflow-hidden">
        <img
          src={champion.image}
          alt={champion.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent"></div>
        
        <div className="absolute inset-0 flex flex-col justify-end p-8">
          <div className="max-w-7xl mx-auto w-full">
            <Link
              to="/champions"
              className="inline-flex items-center gap-2 text-amber-400 hover:text-amber-300 mb-6 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              Torna ai Campioni
            </Link>
            
            <h1 className="text-6xl md:text-7xl font-black text-amber-400 mb-2">
              {champion.name}
            </h1>
            <p className="text-2xl text-gray-300 mb-4">{champion.title}</p>
            
            <div className="flex items-center gap-4 flex-wrap">
              <span className="bg-amber-600 text-black px-4 py-2 rounded-lg font-bold">
                {champion.role}
              </span>
              <div className="flex items-center gap-1">
                {getDifficultyStars(champion.difficulty)}
                <span className="ml-2 text-gray-300">{getDifficultyText(champion.difficulty)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-12">
        {/* Description */}
        <div className="mb-12">
          <h2 className="text-3xl font-black text-amber-400 mb-4">Descrizione</h2>
          <p className="text-xl text-gray-300 leading-relaxed">
            {champion.description}
          </p>
        </div>

        {/* Stats */}
        <div className="mb-12">
          <h2 className="text-3xl font-black text-amber-400 mb-6">Statistiche</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            <div className="bg-zinc-800 p-6 rounded-lg border-2 border-red-500/20">
              <div className="flex items-center gap-2 mb-2">
                <Heart className="w-5 h-5 text-red-500" />
                <span className="text-sm text-gray-400">Punti Ferita</span>
              </div>
              <p className="text-3xl font-black text-white">{champion.stats.hp}</p>
            </div>

            <div className="bg-zinc-800 p-6 rounded-lg border-2 border-blue-500/20">
              <div className="flex items-center gap-2 mb-2">
                <Zap className="w-5 h-5 text-blue-500" />
                <span className="text-sm text-gray-400">Mana</span>
              </div>
              <p className="text-3xl font-black text-white">
                {champion.stats.mana === 0 ? "N/A" : champion.stats.mana}
              </p>
            </div>

            <div className="bg-zinc-800 p-6 rounded-lg border-2 border-amber-500/20">
              <div className="flex items-center gap-2 mb-2">
                <Swords className="w-5 h-5 text-amber-500" />
                <span className="text-sm text-gray-400">Danni Attacco</span>
              </div>
              <p className="text-3xl font-black text-white">{champion.stats.attackDamage}</p>
            </div>

            <div className="bg-zinc-800 p-6 rounded-lg border-2 border-gray-500/20">
              <div className="flex items-center gap-2 mb-2">
                <Shield className="w-5 h-5 text-gray-400" />
                <span className="text-sm text-gray-400">Armatura</span>
              </div>
              <p className="text-3xl font-black text-white">{champion.stats.armor}</p>
            </div>

            <div className="bg-zinc-800 p-6 rounded-lg border-2 border-purple-500/20">
              <div className="flex items-center gap-2 mb-2">
                <Shield className="w-5 h-5 text-purple-500" />
                <span className="text-sm text-gray-400">Resist. Magica</span>
              </div>
              <p className="text-3xl font-black text-white">{champion.stats.magicResist}</p>
            </div>

            <div className="bg-zinc-800 p-6 rounded-lg border-2 border-green-500/20">
              <div className="flex items-center gap-2 mb-2">
                <Swords className="w-5 h-5 text-green-500" />
                <span className="text-sm text-gray-400">Vel. Attacco</span>
              </div>
              <p className="text-3xl font-black text-white">{champion.stats.attackSpeed}</p>
            </div>
          </div>
        </div>

        {/* Abilities */}
        <div>
          <h2 className="text-3xl font-black text-amber-400 mb-6">Abilità</h2>
          <div className="space-y-4">
            <div className="bg-zinc-800 p-6 rounded-lg border-2 border-amber-600/20">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 bg-amber-600 rounded-lg flex items-center justify-center">
                  <span className="font-black text-black text-lg">P</span>
                </div>
                <h3 className="text-xl font-bold text-amber-400">Passiva</h3>
              </div>
              <p className="text-gray-300">{champion.abilities.passive}</p>
            </div>

            {["q", "w", "e", "r"].map((key, index) => (
              <div
                key={key}
                className="bg-zinc-800 p-6 rounded-lg border-2 border-amber-600/20"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-amber-600 to-amber-700 rounded-lg flex items-center justify-center">
                    <span className="font-black text-black text-lg uppercase">{key}</span>
                  </div>
                  <h3 className="text-xl font-bold text-amber-400">
                    Abilità {key.toUpperCase()}
                  </h3>
                </div>
                <p className="text-gray-300">
                  {champion.abilities[key as keyof typeof champion.abilities]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
