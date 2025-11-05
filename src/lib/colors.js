export const speciesColors = {
  Human: "from-blue-500 to-blue-600",
  Droid: "from-orange-500 to-orange-600",
  Wookiee: "from-amber-700 to-amber-800",
  Rodian: "from-green-500 to-green-600",
  Gungan: "from-teal-500 to-teal-600",
  Yodeling: "from-emerald-500 to-emerald-600",
  Trandoshan: "from-red-500 to-red-600",
  "Mon Calamari": "from-cyan-500 to-cyan-600",
  Ewok: "from-yellow-600 to-yellow-700",
  Sullustan: "from-slate-600 to-slate-700",
  Neimodian: "from-purple-500 to-purple-600",
  Gungans: "from-teal-500 to-teal-600",
  Zabrak: "from-red-600 to-red-700",
  Twilek: "from-pink-500 to-pink-600",
  "Twi'lek": "from-pink-500 to-pink-600",
  "Kel Dor": "from-orange-600 to-orange-700",
  Chagrian: "from-blue-700 to-blue-800",
  Geonosian: "from-lime-600 to-lime-700",
  Mirialan: "from-green-600 to-green-700",
  Clawdite: "from-emerald-600 to-emerald-700",
  Besalisk: "from-indigo-600 to-indigo-700",
  Kaminoan: "from-blue-300 to-blue-400",
  Skakoan: "from-slate-500 to-slate-600",
  Muun: "from-gray-600 to-gray-700",
  Togruta: "from-orange-700 to-orange-800",
  Kaleesh: "from-rose-600 to-rose-700",
  "Pau'an": "from-stone-600 to-stone-700",
};

export const getColorBySpecies = (species) => {
  if (!species || species.length === 0) return "from-gray-500 to-gray-600";
  const speciesName = species[0];
  return speciesColors[speciesName] || "from-gray-500 to-gray-600";
};
