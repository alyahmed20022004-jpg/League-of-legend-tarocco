import { champions } from "../data/champions";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts";
import { TrendingUp, Users, Zap, Award } from "lucide-react";

export function Stats() {
  // Role distribution
  const roleData = champions.reduce((acc, champion) => {
    const role = champion.role;
    const existing = acc.find((item) => item.name === role);
    if (existing) {
      existing.value += 1;
    } else {
      acc.push({ name: role, value: 1 });
    }
    return acc;
  }, [] as { name: string; value: number }[]);

  // Difficulty distribution
  const difficultyData = [
    { name: "Facile", value: champions.filter((c) => c.difficulty === 1).length },
    { name: "Medio", value: champions.filter((c) => c.difficulty === 2).length },
    { name: "Difficile", value: champions.filter((c) => c.difficulty === 3).length },
  ];

  // Average stats by role
  const avgStatsByRole = champions.reduce((acc, champion) => {
    const role = champion.role;
    if (!acc[role]) {
      acc[role] = { role, totalHP: 0, totalAD: 0, count: 0 };
    }
    acc[role].totalHP += champion.stats.hp;
    acc[role].totalAD += champion.stats.attackDamage;
    acc[role].count += 1;
    return acc;
  }, {} as Record<string, { role: string; totalHP: number; totalAD: number; count: number }>);

  const avgStatsData = Object.values(avgStatsByRole).map((item) => ({
    role: item.role,
    avgHP: Math.round(item.totalHP / item.count),
    avgAD: Math.round(item.totalAD / item.count),
  }));

  // Top 5 champions by HP
  const topChampionsByHP = [...champions]
    .sort((a, b) => b.stats.hp - a.stats.hp)
    .slice(0, 5)
    .map((c) => ({ name: c.name, hp: c.stats.hp }));

  const COLORS = ["#f59e0b", "#eab308", "#84cc16", "#06b6d4", "#8b5cf6", "#ec4899"];

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-black mb-4 bg-gradient-to-r from-amber-400 to-yellow-300 bg-clip-text text-transparent">
            STATISTICHE
          </h1>
          <p className="text-xl text-gray-400">
            Analisi dettagliata dei campioni di League of Legends
          </p>
        </div>

        {/* Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-zinc-800 p-6 rounded-lg border-2 border-amber-600/20">
            <div className="flex items-center justify-between mb-2">
              <Users className="w-8 h-8 text-amber-400" />
              <TrendingUp className="w-5 h-5 text-green-400" />
            </div>
            <p className="text-4xl font-black text-white mb-1">{champions.length}</p>
            <p className="text-sm text-gray-400">Campioni Totali</p>
          </div>

          <div className="bg-zinc-800 p-6 rounded-lg border-2 border-amber-600/20">
            <div className="flex items-center justify-between mb-2">
              <Award className="w-8 h-8 text-amber-400" />
            </div>
            <p className="text-4xl font-black text-white mb-1">{roleData.length}</p>
            <p className="text-sm text-gray-400">Ruoli Disponibili</p>
          </div>

          <div className="bg-zinc-800 p-6 rounded-lg border-2 border-amber-600/20">
            <div className="flex items-center justify-between mb-2">
              <Zap className="w-8 h-8 text-amber-400" />
            </div>
            <p className="text-4xl font-black text-white mb-1">
              {Math.round(champions.reduce((sum, c) => sum + c.stats.hp, 0) / champions.length)}
            </p>
            <p className="text-sm text-gray-400">PF Medi</p>
          </div>

          <div className="bg-zinc-800 p-6 rounded-lg border-2 border-amber-600/20">
            <div className="flex items-center justify-between mb-2">
              <Users className="w-8 h-8 text-amber-400" />
            </div>
            <p className="text-4xl font-black text-white mb-1">
              {difficultyData.find((d) => d.name === "Facile")?.value || 0}
            </p>
            <p className="text-sm text-gray-400">Campioni Facili</p>
          </div>
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Role Distribution */}
          <div className="bg-zinc-800 p-6 rounded-lg border-2 border-amber-600/20">
            <h2 className="text-2xl font-black text-amber-400 mb-6">
              Distribuzione per Ruolo
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={roleData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {roleData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#27272a",
                    border: "2px solid #f59e0b",
                    borderRadius: "8px",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Difficulty Distribution */}
          <div className="bg-zinc-800 p-6 rounded-lg border-2 border-amber-600/20">
            <h2 className="text-2xl font-black text-amber-400 mb-6">
              Distribuzione per Difficoltà
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={difficultyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#3f3f46" />
                <XAxis dataKey="name" stroke="#a1a1aa" />
                <YAxis stroke="#a1a1aa" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#27272a",
                    border: "2px solid #f59e0b",
                    borderRadius: "8px",
                  }}
                />
                <Bar dataKey="value" fill="#f59e0b" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Average Stats by Role */}
          <div className="bg-zinc-800 p-6 rounded-lg border-2 border-amber-600/20 lg:col-span-2">
            <h2 className="text-2xl font-black text-amber-400 mb-6">
              Statistiche Medie per Ruolo
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={avgStatsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#3f3f46" />
                <XAxis dataKey="role" stroke="#a1a1aa" />
                <YAxis stroke="#a1a1aa" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#27272a",
                    border: "2px solid #f59e0b",
                    borderRadius: "8px",
                  }}
                />
                <Legend />
                <Bar dataKey="avgHP" fill="#ef4444" name="PF Medi" radius={[8, 8, 0, 0]} />
                <Bar dataKey="avgAD" fill="#f59e0b" name="Danni Medi" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Top 5 Champions by HP */}
          <div className="bg-zinc-800 p-6 rounded-lg border-2 border-amber-600/20 lg:col-span-2">
            <h2 className="text-2xl font-black text-amber-400 mb-6">
              Top 5 Campioni per Punti Ferita
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={topChampionsByHP} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#3f3f46" />
                <XAxis type="number" stroke="#a1a1aa" />
                <YAxis dataKey="name" type="category" stroke="#a1a1aa" width={100} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#27272a",
                    border: "2px solid #f59e0b",
                    borderRadius: "8px",
                  }}
                />
                <Bar dataKey="hp" fill="#10b981" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
