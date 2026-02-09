export type CardCategory = "vowel" | "consonant" | "blend" | "digraph" | "vowel_team" | "r_controlled";

export interface SonicCardData {
  id: string;
  letter: string;
  sound: string;
  soundFr: string;
  category: CardCategory;
  difficulty: 1 | 2 | 3;
  color: string;
  exampleWord: string;
  exampleWordFr: string;
}

export const SONIC_CARDS: SonicCardData[] = [
  { id: "v_a", letter: "A", sound: "ah", soundFr: "ah", category: "vowel", difficulty: 1, color: "bg-orange-100 text-orange-600", exampleWord: "cat", exampleWordFr: "chat" },
  { id: "v_e", letter: "E", sound: "eh", soundFr: "euh", category: "vowel", difficulty: 1, color: "bg-yellow-100 text-yellow-600", exampleWord: "bed", exampleWordFr: "lit" },
  { id: "v_i", letter: "I", sound: "ih", soundFr: "ee", category: "vowel", difficulty: 1, color: "bg-green-100 text-green-600", exampleWord: "pig", exampleWordFr: "pic" },
  { id: "v_o", letter: "O", sound: "oh", soundFr: "oh", category: "vowel", difficulty: 1, color: "bg-blue-100 text-blue-600", exampleWord: "dog", exampleWordFr: "dos" },
  { id: "v_u", letter: "U", sound: "uh", soundFr: "oo", category: "vowel", difficulty: 1, color: "bg-purple-100 text-purple-600", exampleWord: "cup", exampleWordFr: "lune" },

  { id: "c_b", letter: "B", sound: "beh", soundFr: "beh", category: "consonant", difficulty: 1, color: "bg-red-100 text-red-600", exampleWord: "bat", exampleWordFr: "bal" },
  { id: "c_c", letter: "C", sound: "keu", soundFr: "seh", category: "consonant", difficulty: 2, color: "bg-teal-100 text-teal-600", exampleWord: "cap", exampleWordFr: "car" },
  { id: "c_d", letter: "D", sound: "deu", soundFr: "deh", category: "consonant", difficulty: 1, color: "bg-indigo-100 text-indigo-600", exampleWord: "dig", exampleWordFr: "dur" },
  { id: "c_f", letter: "F", sound: "fuh", soundFr: "eff", category: "consonant", difficulty: 1, color: "bg-pink-100 text-pink-600", exampleWord: "fan", exampleWordFr: "fil" },
  { id: "c_g", letter: "G", sound: "guh", soundFr: "jeh", category: "consonant", difficulty: 2, color: "bg-lime-100 text-lime-600", exampleWord: "gum", exampleWordFr: "gaz" },
  { id: "c_h", letter: "H", sound: "huh", soundFr: "ahsh", category: "consonant", difficulty: 1, color: "bg-amber-100 text-amber-600", exampleWord: "hat", exampleWordFr: "haut" },
  { id: "c_j", letter: "J", sound: "juh", soundFr: "zhee", category: "consonant", difficulty: 2, color: "bg-cyan-100 text-cyan-600", exampleWord: "jam", exampleWordFr: "jus" },
  { id: "c_k", letter: "K", sound: "kuh", soundFr: "kah", category: "consonant", difficulty: 2, color: "bg-emerald-100 text-emerald-600", exampleWord: "kit", exampleWordFr: "kilo" },
  { id: "c_l", letter: "L", sound: "luh", soundFr: "ell", category: "consonant", difficulty: 1, color: "bg-violet-100 text-violet-600", exampleWord: "log", exampleWordFr: "lac" },
  { id: "c_m", letter: "M", sound: "muh", soundFr: "emm", category: "consonant", difficulty: 1, color: "bg-rose-100 text-rose-600", exampleWord: "map", exampleWordFr: "mer" },
  { id: "c_n", letter: "N", sound: "nuh", soundFr: "enn", category: "consonant", difficulty: 1, color: "bg-sky-100 text-sky-600", exampleWord: "net", exampleWordFr: "nid" },
  { id: "c_p", letter: "P", sound: "puh", soundFr: "peh", category: "consonant", difficulty: 1, color: "bg-fuchsia-100 text-fuchsia-600", exampleWord: "pen", exampleWordFr: "pot" },
  { id: "c_q", letter: "Q", sound: "quh", soundFr: "koo", category: "consonant", difficulty: 2, color: "bg-teal-100 text-teal-600", exampleWord: "quiz", exampleWordFr: "quoi" },
  { id: "c_r", letter: "R", sound: "ruh", soundFr: "air", category: "consonant", difficulty: 1, color: "bg-orange-100 text-orange-600", exampleWord: "run", exampleWordFr: "rue" },
  { id: "c_s", letter: "S", sound: "suh", soundFr: "ess", category: "consonant", difficulty: 1, color: "bg-yellow-100 text-yellow-600", exampleWord: "sun", exampleWordFr: "sol" },
  { id: "c_t", letter: "T", sound: "tuh", soundFr: "teh", category: "consonant", difficulty: 1, color: "bg-green-100 text-green-600", exampleWord: "top", exampleWordFr: "tas" },
  { id: "c_v", letter: "V", sound: "vuh", soundFr: "veh", category: "consonant", difficulty: 1, color: "bg-indigo-100 text-indigo-600", exampleWord: "van", exampleWordFr: "vin" },
  { id: "c_w", letter: "W", sound: "wuh", soundFr: "doo-bluh-veh", category: "consonant", difficulty: 1, color: "bg-pink-100 text-pink-600", exampleWord: "web", exampleWordFr: "wok" },
  { id: "c_x", letter: "X", sound: "ks", soundFr: "eeks", category: "consonant", difficulty: 3, color: "bg-lime-100 text-lime-600", exampleWord: "fox", exampleWordFr: "luxe" },
  { id: "c_y", letter: "Y", sound: "yuh", soundFr: "ee-grek", category: "consonant", difficulty: 1, color: "bg-amber-100 text-amber-600", exampleWord: "yam", exampleWordFr: "yoga" },
  { id: "c_z", letter: "Z", sound: "zuh", soundFr: "zed", category: "consonant", difficulty: 1, color: "bg-cyan-100 text-cyan-600", exampleWord: "zip", exampleWordFr: "zoo" },

  { id: "b_th", letter: "Th", sound: "th", soundFr: "teh-ahsh", category: "blend", difficulty: 3, color: "bg-blue-100 text-blue-600", exampleWord: "thumb", exampleWordFr: "thon" },
  { id: "b_sh", letter: "Sh", sound: "sh", soundFr: "shh", category: "blend", difficulty: 3, color: "bg-purple-100 text-purple-600", exampleWord: "ship", exampleWordFr: "chou" },
  { id: "b_ch", letter: "Ch", sound: "ch", soundFr: "shh", category: "blend", difficulty: 3, color: "bg-red-100 text-red-600", exampleWord: "chip", exampleWordFr: "chat" },

  { id: "eval_qu", letter: "qu", sound: "kwuh", soundFr: "koo", category: "digraph", difficulty: 2, color: "bg-slate-100 text-slate-600", exampleWord: "quilt", exampleWordFr: "qui" },

  { id: "eval_oo", letter: "oo", sound: "ooo", soundFr: "oo", category: "vowel_team", difficulty: 2, color: "bg-orange-100 text-orange-700", exampleWord: "moon", exampleWordFr: "loup" },
  { id: "eval_ee", letter: "ee", sound: "eee", soundFr: "ee", category: "vowel_team", difficulty: 2, color: "bg-yellow-100 text-yellow-700", exampleWord: "bee", exampleWordFr: "vie" },
  { id: "eval_ai", letter: "ai", sound: "ayyy", soundFr: "eh", category: "vowel_team", difficulty: 2, color: "bg-green-100 text-green-700", exampleWord: "rain", exampleWordFr: "lait" },
  { id: "eval_oa", letter: "oa", sound: "ohhh", soundFr: "oh", category: "vowel_team", difficulty: 2, color: "bg-blue-100 text-blue-700", exampleWord: "boat", exampleWordFr: "eau" },

  { id: "eval_ar", letter: "ar", sound: "rrr", soundFr: "air", category: "r_controlled", difficulty: 3, color: "bg-rose-100 text-rose-700", exampleWord: "car", exampleWordFr: "art" },
  { id: "eval_or", letter: "or", sound: "orr", soundFr: "orr", category: "r_controlled", difficulty: 3, color: "bg-amber-100 text-amber-700", exampleWord: "fork", exampleWordFr: "or" },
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
  masteredCards: ["v_a", "c_m", "c_s", "c_t", "c_b"],
  needsPractice: ["c_c", "c_k", "c_q"],
};
