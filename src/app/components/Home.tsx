import { Link } from "react-router";
import { Swords, Users, Trophy, Target } from "lucide-react";

export function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=1920')",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl">
          <h1 className="text-6xl md:text-8xl font-black mb-6 bg-gradient-to-r from-red-500 via-red-400 to-red-500 bg-clip-text text-transparent">
            LEAGUE OF LEGENDS
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8">
            Esplora i Campioni, Scopri Strategie, Domina la Landa
          </p>
          <Link 
            to="/champions"
            className="inline-block bg-gradient-to-r from-amber-600 to-yellow-600 hover:from-amber-500 hover:to-yellow-500 text-black px-8 py-4 rounded-lg font-bold text-lg transition-all transform hover:scale-105"
          >
            Scopri i Campioni
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-zinc-900">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-black text-center mb-16 text-amber-400">
            Caratteristiche
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-zinc-800 p-8 rounded-lg border-2 border-amber-600/20 hover:border-amber-600 transition-all">
              <div className="w-14 h-14 bg-amber-600 rounded-lg flex items-center justify-center mb-4">
                <Swords className="w-8 h-8 text-black" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-amber-400">160+ Campioni</h3>
              <p className="text-gray-400">
                Esplora una vasta collezione di campioni unici con abilità diverse
              </p>
            </div>

            <div className="bg-zinc-800 p-8 rounded-lg border-2 border-amber-600/20 hover:border-amber-600 transition-all">
              <div className="w-14 h-14 bg-amber-600 rounded-lg flex items-center justify-center mb-4">
                <Target className="w-8 h-8 text-black" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-amber-400">Guide Dettagliate</h3>
              <p className="text-gray-400">
                Statistiche, abilità e strategie per ogni campione
              </p>
            </div>

            <div className="bg-zinc-800 p-8 rounded-lg border-2 border-amber-600/20 hover:border-amber-600 transition-all">
              <div className="w-14 h-14 bg-amber-600 rounded-lg flex items-center justify-center mb-4">
                <Users className="w-8 h-8 text-black" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-amber-400">Ruoli Diversi</h3>
              <p className="text-gray-400">
                Combattenti, Maghi, Tiratori, Assassini, Tank e Supporti
              </p>
            </div>

            <div className="bg-zinc-800 p-8 rounded-lg border-2 border-amber-600/20 hover:border-amber-600 transition-all">
              <div className="w-14 h-14 bg-amber-600 rounded-lg flex items-center justify-center mb-4">
                <Trophy className="w-8 h-8 text-black" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-amber-400">Competitivo</h3>
              <p className="text-gray-400">
                Strategie e build per salire di rango e dominare
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-amber-900/20 to-yellow-900/20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-black mb-6 text-amber-400">
            Pronto a Iniziare?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Unisciti a milioni di giocatori in tutto il mondo e inizia la tua avventura
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/champions"
              className="bg-gradient-to-r from-amber-600 to-yellow-600 hover:from-amber-500 hover:to-yellow-500 text-black px-8 py-4 rounded-lg font-bold text-lg transition-all transform hover:scale-105"
            >
              Esplora Campioni
            </Link>
            <Link 
              to="/stats"
              className="bg-zinc-800 hover:bg-zinc-700 text-amber-400 px-8 py-4 rounded-lg font-bold text-lg border-2 border-amber-600 transition-all"
            >
              Vedi Statistiche
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
