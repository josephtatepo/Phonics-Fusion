export interface SonicCardData {
  id: string;
  letter: string;
  sound: string;
  soundFr: string;
  category: "vowel" | "consonant" | "blend";
  difficulty: 1 | 2 | 3;
  color: string;
}

export const SONIC_CARDS: SonicCardData[] = [
  { id: "a", letter: "A", sound: "aah", soundFr: "ah", category: "vowel", difficulty: 1, color: "bg-orange-100 text-orange-600" },
  { id: "e", letter: "E", sound: "eh", soundFr: "euh", category: "vowel", difficulty: 1, color: "bg-yellow-100 text-yellow-600" },
  { id: "i", letter: "I", sound: "ih", soundFr: "ee", category: "vowel", difficulty: 1, color: "bg-green-100 text-green-600" },
  { id: "o", letter: "O", sound: "aww", soundFr: "oh", category: "vowel", difficulty: 1, color: "bg-blue-100 text-blue-600" },
  { id: "u", letter: "U", sound: "uh", soundFr: "oo", category: "vowel", difficulty: 1, color: "bg-purple-100 text-purple-600" },

  { id: "b", letter: "B", sound: "buh", soundFr: "beh", category: "consonant", difficulty: 1, color: "bg-red-100 text-red-600" },
  { id: "c", letter: "C", sound: "cuh", soundFr: "seh", category: "consonant", difficulty: 2, color: "bg-teal-100 text-teal-600" },
  { id: "d", letter: "D", sound: "duh", soundFr: "deh", category: "consonant", difficulty: 1, color: "bg-indigo-100 text-indigo-600" },
  { id: "f", letter: "F", sound: "fuh", soundFr: "eff", category: "consonant", difficulty: 1, color: "bg-pink-100 text-pink-600" },
  { id: "g", letter: "G", sound: "guh", soundFr: "jeh", category: "consonant", difficulty: 2, color: "bg-lime-100 text-lime-600" },
  { id: "h", letter: "H", sound: "huh", soundFr: "ahsh", category: "consonant", difficulty: 1, color: "bg-amber-100 text-amber-600" },
  { id: "j", letter: "J", sound: "juh", soundFr: "zhee", category: "consonant", difficulty: 2, color: "bg-cyan-100 text-cyan-600" },
  { id: "k", letter: "K", sound: "kuh", soundFr: "kah", category: "consonant", difficulty: 2, color: "bg-emerald-100 text-emerald-600" },
  { id: "l", letter: "L", sound: "luh", soundFr: "ell", category: "consonant", difficulty: 1, color: "bg-violet-100 text-violet-600" },
  { id: "m", letter: "M", sound: "muh", soundFr: "emm", category: "consonant", difficulty: 1, color: "bg-rose-100 text-rose-600" },
  { id: "n", letter: "N", sound: "nuh", soundFr: "enn", category: "consonant", difficulty: 1, color: "bg-sky-100 text-sky-600" },
  { id: "p", letter: "P", sound: "puh", soundFr: "peh", category: "consonant", difficulty: 1, color: "bg-fuchsia-100 text-fuchsia-600" },
  { id: "r", letter: "R", sound: "ruh", soundFr: "air", category: "consonant", difficulty: 1, color: "bg-orange-100 text-orange-600" },
  { id: "s", letter: "S", sound: "suh", soundFr: "ess", category: "consonant", difficulty: 1, color: "bg-yellow-100 text-yellow-600" },
  { id: "t", letter: "T", sound: "tuh", soundFr: "teh", category: "consonant", difficulty: 1, color: "bg-green-100 text-green-600" },
  { id: "q", letter: "Q", sound: "kwuh", soundFr: "koo", category: "consonant", difficulty: 2, color: "bg-teal-100 text-teal-600" },
  { id: "v", letter: "V", sound: "vuh", soundFr: "veh", category: "consonant", difficulty: 1, color: "bg-indigo-100 text-indigo-600" },
  { id: "w", letter: "W", sound: "wuh", soundFr: "doo-bluh-veh", category: "consonant", difficulty: 1, color: "bg-pink-100 text-pink-600" },
  { id: "x", letter: "X", sound: "ks", soundFr: "eeks", category: "consonant", difficulty: 3, color: "bg-lime-100 text-lime-600" },
  { id: "y", letter: "Y", sound: "yuh", soundFr: "ee-grek", category: "consonant", difficulty: 1, color: "bg-amber-100 text-amber-600" },
  { id: "z", letter: "Z", sound: "zuh", soundFr: "zed", category: "consonant", difficulty: 1, color: "bg-cyan-100 text-cyan-600" },

  { id: "th", letter: "Th", sound: "thuh", soundFr: "teh-ahsh", category: "blend", difficulty: 3, color: "bg-blue-100 text-blue-600" },
  { id: "sh", letter: "Sh", sound: "shuh", soundFr: "shh", category: "blend", difficulty: 3, color: "bg-purple-100 text-purple-600" },
  { id: "ch", letter: "Ch", sound: "chuh", soundFr: "shh", category: "blend", difficulty: 3, color: "bg-red-100 text-red-600" },
];

export const MOCK_USER_STATS = {
  dailyProgress: [
    { day: "Mon", count: 5 },
    { day: "Tue", count: 8 },
    { day: "Wed", count: 12 },
    { day: "Thu", count: 7 },
    { day: "Fri", count: 15 },
    { day: "Sat", count: 10 },
    { day: "Sun", count: 20 },
  ],
  masteredCards: ["a", "m", "s", "t", "b"],
  needsPractice: ["c", "k", "q"],
};
