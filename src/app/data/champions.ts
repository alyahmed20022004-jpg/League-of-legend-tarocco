export interface Champion {
  id: string;
  name: string;
  title: string;
  role: string;
  difficulty: number;
  image: string;
  description: string;
  stats: {
    hp: number;
    mana: number;
    attackDamage: number;
    armor: number;
    magicResist: number;
    attackSpeed: number;
  };
  abilities: {
    passive: string;
    q: string;
    w: string;
    e: string;
    r: string;
  };
}

export const champions: Champion[] = [
  {
    id: "garen",
    name: "Garen",
    title: "Il Potere di Demacia",
    role: "Combattente",
    difficulty: 1,
    image: "https://images.unsplash.com/photo-1765606290905-b9d377ea4d5e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW50YXN5JTIwd2FycmlvciUyMGdhbWUlMjBjaGFyYWN0ZXJ8ZW58MXx8fHwxNzc0OTY1NzA3fDA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Un nobile guerriero di Demacia, Garen è orgoglioso e leale, determinato a difendere la sua patria.",
    stats: {
      hp: 620,
      mana: 0,
      attackDamage: 66,
      armor: 38,
      magicResist: 32,
      attackSpeed: 0.625
    },
    abilities: {
      passive: "Perseveranza - Rigenera salute quando non in combattimento",
      q: "Colpo Decisivo - Potenzia il prossimo attacco e ottiene velocità",
      w: "Coraggio - Aumenta resistenze e riduce danni in arrivo",
      e: "Giudizio - Rotea la spada infliggendo danni multipli",
      r: "Giustizia di Demacia - Infligge danni veri proporzionali ai PF mancanti"
    }
  },
  {
    id: "lux",
    name: "Lux",
    title: "La Signora della Luce",
    role: "Mago",
    difficulty: 2,
    image: "https://images.unsplash.com/photo-1662354918219-536bed9d754a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW50YXN5JTIwbWFnZSUyMHdpemFyZCUyMG1hZ2ljYWx8ZW58MXx8fHwxNzc0OTY1NzA4fDA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Una maga di Demacia con poteri straordinari sulla luce, Lux combatte per proteggere il suo regno.",
    stats: {
      hp: 490,
      mana: 480,
      attackDamage: 54,
      armor: 19,
      magicResist: 30,
      attackSpeed: 0.669
    },
    abilities: {
      passive: "Illuminazione - Gli incantesimi marcano i nemici per danni extra",
      q: "Legame di Luce - Lancia una sfera che lega e immobilizza",
      w: "Prisma della Luce - Scudo magico per gli alleati",
      e: "Anomalia Lucente - Area di rallentamento ed esplosione",
      r: "Scintilla Finale - Raggio laser devastante"
    }
  },
  {
    id: "ashe",
    name: "Ashe",
    title: "L'Arciera di Ghiaccio",
    role: "Tiratore",
    difficulty: 2,
    image: "https://images.unsplash.com/photo-1562008752-2459495a0c05?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW50YXN5JTIwYXJjaGVyJTIwcmFuZ2VyfGVufDF8fHx8MTc3NDg5MjUzOXww&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Regina del Freljord, Ashe guida il suo popolo con saggezza e il suo arco magico.",
    stats: {
      hp: 570,
      mana: 280,
      attackDamage: 59,
      armor: 26,
      magicResist: 30,
      attackSpeed: 0.658
    },
    abilities: {
      passive: "Colpo di Gelo - Danni critici rallentano i nemici",
      q: "Raffica Concentrata - Attacchi più veloci in ventaglio",
      w: "Freccia di Cristallo - Spara frecce multiple a ventaglio",
      e: "Esploratore Alato - Rivela un'area della mappa",
      r: "Freccia di Cristallo Incantata - Freccia che stordisce il bersaglio"
    }
  },
  {
    id: "zed",
    name: "Zed",
    title: "Il Maestro delle Ombre",
    role: "Assassino",
    difficulty: 3,
    image: "https://images.unsplash.com/photo-1691390927195-3f3b16849982?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW50YXN5JTIwYXNzYXNzaW4lMjBuaW5qYSUyMGRhcmt8ZW58MXx8fHwxNzc0OTY1NzA4fDA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Ex-membro dell'Ordine Kinkou, Zed abbracciò le ombre proibite per ottenere più potere.",
    stats: {
      hp: 584,
      mana: 200,
      attackDamage: 63,
      armor: 32,
      magicResist: 29,
      attackSpeed: 0.651
    },
    abilities: {
      passive: "Disprezzo per i Deboli - Danni extra contro bersagli con pochi PF",
      q: "Shuriken Tagliente - Lancia shuriken che infliggono danni",
      w: "Ombra Vivente - Crea un'ombra che replica le abilità",
      e: "Taglio delle Ombre - Gira le lame danneggiando e rallentando",
      r: "Marchio della Morte - Teletrasporto e replica dei danni inflitti"
    }
  },
  {
    id: "leona",
    name: "Leona",
    title: "L'Alba Radiosa",
    role: "Tank",
    difficulty: 2,
    image: "https://images.unsplash.com/photo-1734122373993-36745ac6b688?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW50YXN5JTIwdGFuayUyMGtuaWdodCUyMGFybW9yfGVufDF8fHx8MTc3NDk2NTcwOXww&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Una paladina del Solari, Leona incarna il potere del sole per proteggere i suoi alleati.",
    stats: {
      hp: 616,
      mana: 302,
      attackDamage: 60,
      armor: 47,
      magicResist: 32,
      attackSpeed: 0.625
    },
    abilities: {
      passive: "Luce del Sole - Gli alleati infliggono danni extra sui nemici colpiti",
      q: "Lama dello Zenith - Stordisce con il prossimo attacco",
      w: "Eclissi - Crea uno scudo e infligge danni circostanti",
      e: "Zenit Sword - Scaglia la spada e si teletrasporta al nemico",
      r: "Bagliore Solare - Area massiva di rallentamento e stordimento"
    }
  },
  {
    id: "soraka",
    name: "Soraka",
    title: "La Guaritrice Stellare",
    role: "Supporto",
    difficulty: 1,
    image: "https://images.unsplash.com/photo-1771895024920-97f77c455f74?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW50YXN5JTIwc3VwcG9ydCUyMGhlYWxlcnxlbnwxfHx8fDE3NzQ5NjU3MDl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Una volta essere celeste, Soraka scelse di diventare mortale per guarire i bisognosi.",
    stats: {
      hp: 535,
      mana: 425,
      attackDamage: 50,
      armor: 32,
      magicResist: 30,
      attackSpeed: 0.625
    },
    abilities: {
      passive: "Salvezza - Velocità aumentata verso alleati con poca salute",
      q: "Caduta di Stelle - Danneggia nemici e ottiene cure potenziate",
      w: "Astrale Infusione - Guarisce un alleato sacrificando PF propri",
      e: "Equinozio - Crea una zona di silenzio e root",
      r: "Desiderio - Guarisce tutti gli alleati sulla mappa"
    }
  },
  {
    id: "shyvana",
    name: "Shyvana",
    title: "La Semidragona",
    role: "Combattente",
    difficulty: 2,
    image: "https://images.unsplash.com/photo-1763315371278-623eeaae97cb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW50YXN5JTIwZHJhZ29uJTIwbW9uc3RlcnxlbnwxfHx8fDE3NzQ5NjU3MDl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Una creatura mezza umana e mezza drago, Shyvana cerca di trovare il suo posto nel mondo.",
    stats: {
      hp: 595,
      mana: 100,
      attackDamage: 66,
      armor: 34,
      magicResist: 32,
      attackSpeed: 0.658
    },
    abilities: {
      passive: "Furia di Dracoborn - Attacchi su draghi generano Furia",
      q: "Colpo Doppio - Due attacchi rapidi",
      w: "Incenerimento - Aura di fuoco che danneggia nemici vicini",
      e: "Fiamma di Fiamma - Lancia una sfera di fuoco",
      r: "Discesa del Drago - Si trasforma in drago e vola verso un'area"
    }
  },
  {
    id: "brand",
    name: "Brand",
    title: "La Vendetta Ardente",
    role: "Mago",
    difficulty: 2,
    image: "https://images.unsplash.com/photo-1764776810917-8e56da44b46c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW50YXN5JTIwZmlyZSUyMGRlbW9ufGVufDF8fHx8MTc3NDk2NTcxMHww&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Una volta un marinaio mortale, ora è posseduto da un'antica e terrificante entità di fuoco.",
    stats: {
      hp: 520,
      mana: 469,
      attackDamage: 57,
      armor: 27,
      magicResist: 30,
      attackSpeed: 0.681
    },
    abilities: {
      passive: "Incendio - Le abilità bruciano i nemici nel tempo",
      q: "Pilastro di Fiamme - Stordisce nemici già in fiamme",
      w: "Colonna di Fiamma - Fa esplodere un'area dopo un ritardo",
      e: "Conflagrazione - Spara fiamme che si propagano",
      r: "Piroclasma - Palla di fuoco che rimbalza tra i nemici"
    }
  },
  {
    id: "rengar",
    name: "Rengar",
    title: "Il Cacciatore Feroce",
    role: "Assassino",
    difficulty: 3,
    image: "https://images.unsplash.com/photo-1615712277184-fe0d6ed35fd3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW50YXN5JTIwYmVhc3QlMjBodW50ZXJ8ZW58MXx8fHwxNzc0OTY1NzExfDA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Un feroce cacciatore vastaya che vive per la caccia e cerca vendetta contro Kha'Zix.",
    stats: {
      hp: 585,
      mana: 4,
      attackDamage: 68,
      armor: 34,
      magicResist: 32,
      attackSpeed: 0.667
    },
    abilities: {
      passive: "Caccia Invisibile - Può saltare dai cespugli",
      q: "Colpo Selvaggio - Potenzia l'attacco base",
      w: "Ruggito di Battaglia - Ruggisce curando e danneggiando",
      e: "Bolas - Lancia bolas che rallentano o immobilizzano",
      r: "Caccia Estrema - Diventa invisibile e rivela nemici vicini"
    }
  },
  {
    id: "yasuo",
    name: "Yasuo",
    title: "L'Imperdonato",
    role: "Combattente",
    difficulty: 3,
    image: "https://images.unsplash.com/photo-1760048909772-a9ebc1b783d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW50YXN5JTIwc2FtdXJhaSUyMHdhcnJpb3J8ZW58MXx8fHwxNzc0OTY1NzExfDA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Un maestro spadaccino ioniano falsamente accusato di omicidio, ora in cerca di redenzione.",
    stats: {
      hp: 490,
      mana: 0,
      attackDamage: 60,
      armor: 30,
      magicResist: 32,
      attackSpeed: 0.697
    },
    abilities: {
      passive: "Via del Viandante - Scudo quando in movimento",
      q: "Tempesta d'Acciaio - Colpi di spada che generano tornado",
      w: "Muro di Vento - Blocca i proiettili nemici",
      e: "Vento Impetuoso - Scatta attraverso i nemici",
      r: "Ultimo Soffio - Teletrasporta e colpisce nemici sospesi"
    }
  }
];

export const roles = [
  "Tutti",
  "Combattente",
  "Mago",
  "Tiratore",
  "Assassino",
  "Tank",
  "Supporto"
];
