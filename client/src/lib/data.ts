export interface SonicCardData {
  id: string;
  letter: string;
  sound: string; // Phonetic representation e.g. "ah"
  category: "vowel" | "consonant" | "blend";
  difficulty: 1 | 2 | 3;
  color: string; // Tailwind class suggestion or hex
}

export const SONIC_CARDS: SonicCardData[] = [
  // Vowels
  { id: "a", letter: "A", sound: "aah", category: "vowel", difficulty: 1, color: "bg-orange-100 text-orange-600" },
  { id: "e", letter: "E", sound: "eh", category: "vowel", difficulty: 1, color: "bg-yellow-100 text-yellow-600" },
  { id: "i", letter: "I", sound: "ih", category: "vowel", difficulty: 1, color: "bg-green-100 text-green-600" },
  { id: "o", letter: "O", sound: "aww", category: "vowel", difficulty: 1, color: "bg-blue-100 text-blue-600" },
  { id: "u", letter: "U", sound: "uh", category: "vowel", difficulty: 1, color: "bg-purple-100 text-purple-600" },

  // Common Consonants
  { id: "b", letter: "B", sound: "buh", category: "consonant", difficulty: 1, color: "bg-red-100 text-red-600" },
  { id: "c", letter: "C", sound: "cuh", category: "consonant", difficulty: 2, color: "bg-teal-100 text-teal-600" },
  { id: "d", letter: "D", sound: "duh", category: "consonant", difficulty: 1, color: "bg-indigo-100 text-indigo-600" },
  { id: "f", letter: "F", sound: "fuh", category: "consonant", difficulty: 1, color: "bg-pink-100 text-pink-600" },
  { id: "g", letter: "G", sound: "guh", category: "consonant", difficulty: 2, color: "bg-lime-100 text-lime-600" },
  { id: "h", letter: "H", sound: "huh", category: "consonant", difficulty: 1, color: "bg-amber-100 text-amber-600" },
  { id: "j", letter: "J", sound: "juh", category: "consonant", difficulty: 2, color: "bg-cyan-100 text-cyan-600" },
  { id: "k", letter: "K", sound: "kuh", category: "consonant", difficulty: 2, color: "bg-emerald-100 text-emerald-600" },
  { id: "l", letter: "L", sound: "luh", category: "consonant", difficulty: 1, color: "bg-violet-100 text-violet-600" },
  { id: "m", letter: "M", sound: "muh", category: "consonant", difficulty: 1, color: "bg-rose-100 text-rose-600" },
  { id: "n", letter: "N", sound: "nuh", category: "consonant", difficulty: 1, color: "bg-sky-100 text-sky-600" },
  { id: "p", letter: "P", sound: "puh", category: "consonant", difficulty: 1, color: "bg-fuchsia-100 text-fuchsia-600" },
  { id: "r", letter: "R", sound: "ruh", category: "consonant", difficulty: 1, color: "bg-orange-100 text-orange-600" },
  { id: "s", letter: "S", sound: "suh", category: "consonant", difficulty: 1, color: "bg-yellow-100 text-yellow-600" },
  { id: "t", letter: "T", sound: "tuh", category: "consonant", difficulty: 1, color: "bg-green-100 text-green-600" },
  { id: "q", letter: "Q", sound: "kwuh", category: "consonant", difficulty: 2, color: "bg-teal-100 text-teal-600" },
  { id: "v", letter: "V", sound: "vuh", category: "consonant", difficulty: 1, color: "bg-indigo-100 text-indigo-600" },
  { id: "w", letter: "W", sound: "wuh", category: "consonant", difficulty: 1, color: "bg-pink-100 text-pink-600" },
  { id: "x", letter: "X", sound: "ks", category: "consonant", difficulty: 3, color: "bg-lime-100 text-lime-600" },
  { id: "y", letter: "Y", sound: "yuh", category: "consonant", difficulty: 1, color: "bg-amber-100 text-amber-600" },
  { id: "z", letter: "Z", sound: "zuh", category: "consonant", difficulty: 1, color: "bg-cyan-100 text-cyan-600" },
  
  // Tricky / Blends
  { id: "th", letter: "Th", sound: "thuh", category: "blend", difficulty: 3, color: "bg-blue-100 text-blue-600" },
  { id: "sh", letter: "Sh", sound: "shuh", category: "blend", difficulty: 3, color: "bg-purple-100 text-purple-600" },
  { id: "ch", letter: "Ch", sound: "chuh", category: "blend", difficulty: 3, color: "bg-red-100 text-red-600" },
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
