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
  // Vowels — short vowel sounds used in phonics
  { id: "a", letter: "A", sound: "ah", soundFr: "ah", category: "vowel", difficulty: 1, color: "bg-orange-100 text-orange-600" },       // /æ/ as in "apple"
  { id: "e", letter: "E", sound: "eh", soundFr: "euh", category: "vowel", difficulty: 1, color: "bg-yellow-100 text-yellow-600" },      // /ɛ/ as in "egg"
  { id: "i", letter: "I", sound: "ih", soundFr: "ee", category: "vowel", difficulty: 1, color: "bg-green-100 text-green-600" },         // /ɪ/ as in "igloo"
  { id: "o", letter: "O", sound: "oh", soundFr: "oh", category: "vowel", difficulty: 1, color: "bg-blue-100 text-blue-600" },           // /ɒ/ as in "octopus"
  { id: "u", letter: "U", sound: "uh", soundFr: "oo", category: "vowel", difficulty: 1, color: "bg-purple-100 text-purple-600" },       // /ʌ/ as in "umbrella"

  // Consonants — the letter's phonetic sound, not its name
  { id: "b", letter: "B", sound: "b", soundFr: "beh", category: "consonant", difficulty: 1, color: "bg-red-100 text-red-600" },         // /b/ as in "ball"
  { id: "c", letter: "C", sound: "k", soundFr: "seh", category: "consonant", difficulty: 2, color: "bg-teal-100 text-teal-600" },       // /k/ as in "cat"
  { id: "d", letter: "D", sound: "d", soundFr: "deh", category: "consonant", difficulty: 1, color: "bg-indigo-100 text-indigo-600" },   // /d/ as in "dog"
  { id: "f", letter: "F", sound: "fff", soundFr: "eff", category: "consonant", difficulty: 1, color: "bg-pink-100 text-pink-600" },     // /f/ as in "fish"
  { id: "g", letter: "G", sound: "g", soundFr: "jeh", category: "consonant", difficulty: 2, color: "bg-lime-100 text-lime-600" },       // /g/ as in "go"
  { id: "h", letter: "H", sound: "h", soundFr: "ahsh", category: "consonant", difficulty: 1, color: "bg-amber-100 text-amber-600" },   // /h/ as in "hat"
  { id: "j", letter: "J", sound: "j", soundFr: "zhee", category: "consonant", difficulty: 2, color: "bg-cyan-100 text-cyan-600" },     // /dʒ/ as in "jump"
  { id: "k", letter: "K", sound: "k", soundFr: "kah", category: "consonant", difficulty: 2, color: "bg-emerald-100 text-emerald-600" }, // /k/ as in "kite"
  { id: "l", letter: "L", sound: "lll", soundFr: "ell", category: "consonant", difficulty: 1, color: "bg-violet-100 text-violet-600" }, // /l/ as in "lamp"
  { id: "m", letter: "M", sound: "mmm", soundFr: "emm", category: "consonant", difficulty: 1, color: "bg-rose-100 text-rose-600" },    // /m/ as in "moon"
  { id: "n", letter: "N", sound: "nnn", soundFr: "enn", category: "consonant", difficulty: 1, color: "bg-sky-100 text-sky-600" },       // /n/ as in "nest"
  { id: "p", letter: "P", sound: "p", soundFr: "peh", category: "consonant", difficulty: 1, color: "bg-fuchsia-100 text-fuchsia-600" }, // /p/ as in "pen"
  { id: "r", letter: "R", sound: "rrr", soundFr: "air", category: "consonant", difficulty: 1, color: "bg-orange-100 text-orange-600" }, // /r/ as in "run"
  { id: "s", letter: "S", sound: "sss", soundFr: "ess", category: "consonant", difficulty: 1, color: "bg-yellow-100 text-yellow-600" }, // /s/ as in "sun"
  { id: "t", letter: "T", sound: "t", soundFr: "teh", category: "consonant", difficulty: 1, color: "bg-green-100 text-green-600" },     // /t/ as in "top"
  { id: "q", letter: "Q", sound: "kw", soundFr: "koo", category: "consonant", difficulty: 2, color: "bg-teal-100 text-teal-600" },      // /kw/ as in "queen"
  { id: "v", letter: "V", sound: "vvv", soundFr: "veh", category: "consonant", difficulty: 1, color: "bg-indigo-100 text-indigo-600" }, // /v/ as in "van"
  { id: "w", letter: "W", sound: "wuh", soundFr: "doo-bluh-veh", category: "consonant", difficulty: 1, color: "bg-pink-100 text-pink-600" }, // /w/ as in "wet"
  { id: "x", letter: "X", sound: "ks", soundFr: "eeks", category: "consonant", difficulty: 3, color: "bg-lime-100 text-lime-600" },    // /ks/ as in "fox"
  { id: "y", letter: "Y", sound: "yuh", soundFr: "ee-grek", category: "consonant", difficulty: 1, color: "bg-amber-100 text-amber-600" }, // /j/ as in "yes"
  { id: "z", letter: "Z", sound: "zzz", soundFr: "zed", category: "consonant", difficulty: 1, color: "bg-cyan-100 text-cyan-600" },    // /z/ as in "zoo"

  // Blends — the combined phonetic sound
  { id: "th", letter: "Th", sound: "th", soundFr: "teh-ahsh", category: "blend", difficulty: 3, color: "bg-blue-100 text-blue-600" },   // /θ/ as in "think"
  { id: "sh", letter: "Sh", sound: "sh", soundFr: "shh", category: "blend", difficulty: 3, color: "bg-purple-100 text-purple-600" },    // /ʃ/ as in "ship"
  { id: "ch", letter: "Ch", sound: "ch", soundFr: "shh", category: "blend", difficulty: 3, color: "bg-red-100 text-red-600" },          // /tʃ/ as in "chip"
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
