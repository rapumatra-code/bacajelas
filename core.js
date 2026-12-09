// BacaJelas core logic — pure functions, no network, works offline.
// Shared by index.html (browser) and tests (Node).
(function (global) {
  "use strict";

  // Small Indonesian hard-word glossary: word -> plain meaning.
  var GLOSSARY = {
    "mengimplementasikan": "menerapkan / menjalankan",
    "implementasi": "penerapan",
    "signifikan": "cukup besar / penting",
    "memfasilitasi": "membantu menyediakan",
    "fasilitasi": "bantuan penyediaan",
    "konsekuensi": "akibat",
    "fundamental": "mendasar / paling dasar",
    "komprehensif": "menyeluruh / lengkap",
    "optimal": "paling baik",
    "efisiensi": "hemat waktu dan tenaga",
    "efisien": "hemat dan cepat",
    "partisipasi": "keikutsertaan",
    "berpartisipasi": "ikut serta",
    "distribusi": "pembagian / penyaluran",
    "infrastruktur": "sarana dasar (jalan, listrik, air)",
    "kesejahteraan": "keadaan hidup yang baik",
    "pemberdayaan": "membuat orang mampu mandiri",
    "berkelanjutan": "terus berjalan dalam jangka panjang",
    "transparansi": "keterbukaan",
    "akuntabilitas": "tanggung jawab yang bisa diperiksa",
    "regulasi": "aturan resmi",
    "kebijakan": "keputusan / aturan pemerintah",
    "sosialisasi": "penyampaian informasi ke masyarakat",
    "verifikasi": "pemeriksaan kebenaran",
    "validasi": "pengesahan / pemeriksaan keabsahan",
    "asumsi": "dugaan awal",
    "hipotesis": "dugaan yang akan diuji",
    "analisis": "pengkajian / penelaahan",
    "evaluasi": "penilaian",
    "kriteria": "syarat / ukuran penilaian",
    "prioritas": "yang didahulukan",
    "alternatif": "pilihan lain",
    "konvensional": "cara biasa / tradisional",
    "digitalisasi": "pengubahan ke bentuk digital",
    "literasi": "kemampuan membaca dan memahami",
    "inklusi": "pelibatan semua orang tanpa kecuali",
    "aksesibilitas": "kemudahan untuk diakses semua orang",
    "disabilitas": "keterbatasan fisik/mental jangka panjang",
    "neurodivergen": "cara kerja otak yang berbeda (mis. autisme, ADHD, disleksia)",
    "kurikulum": "rencana pelajaran",
    "kompetensi": "kemampuan yang harus dikuasai",
    "asesmen": "penilaian hasil belajar",
    "remedial": "pelajaran perbaikan",
    "stimulasi": "rangsangan untuk perkembangan",
    "intervensi": "tindakan bantuan",
    "rehabilitasi": "pemulihan kemampuan",
    "diagnosis": "penentuan penyakit/kondisi",
    "gejala": "tanda-tanda penyakit",
    "imunisasi": "pemberian vaksin",
    "sanitasi": "kebersihan lingkungan dan air",
    "nutrisi": "zat gizi makanan",
    "stunting": "gagal tumbuh pada anak karena kurang gizi",
    "prevalensi": "jumlah kasus dalam suatu populasi",
    "insiden": "kejadian kasus baru",
    "mortalitas": "angka kematian",
    "morbiditas": "angka kesakitan"
  };

  function splitSentences(text) {
    var clean = String(text || "").replace(/\s+/g, " ").trim();
    if (!clean) return [];
    // Protect times/numbers like "08.00" and "1.000" from being split.
    clean = clean.replace(/(\d)\.(\d)/g, "$1\u0001$2");
    // Split on sentence enders, keep abbreviations like "Dr." / "No." intact-ish.
    var parts = clean.match(/[^.!?…]+[.!?…]+["')\]]*|[^.!?…]+$/g) || [];
    return parts.map(function (s) { return s.replace(/\u0001/g, ".").trim(); }).filter(Boolean);
  }

  function wordsOf(text) {
    return String(text || "").toLowerCase().match(/[a-zà-ÿ]+(?:-[a-zà-ÿ]+)*/g) || [];
  }

  // Rough Indonesian syllable estimate: count vowel groups.
  function syllables(word) {
    var w = String(word).toLowerCase().replace(/[^a-zà-ÿ]/g, "");
    if (!w) return 0;
    var groups = w.match(/[aeiouà-ÿ]+/g);
    return Math.max(1, groups ? groups.length : 1);
  }

  function analyze(text) {
    var sentences = splitSentences(text);
    var words = wordsOf(text);
    var hard = [];
    var seen = {};
    words.forEach(function (w) {
      if (GLOSSARY[w] && !seen[w]) { seen[w] = true; hard.push({ word: w, meaning: GLOSSARY[w] }); }
    });
    var totalSyll = words.reduce(function (a, w) { return a + syllables(w); }, 0);
    var avgSentence = sentences.length ? words.length / sentences.length : 0;
    var avgSyll = words.length ? totalSyll / words.length : 0;
    // Simple 0-100 ease score (higher = easier), tuned for Indonesian prose.
    var ease = 100 - Math.max(0, (avgSentence - 12)) * 2.2 - Math.max(0, (avgSyll - 1.9)) * 28 - hard.length * 1.5;
    ease = Math.round(Math.min(100, Math.max(0, ease)));
    var level = ease >= 75 ? "Mudah" : ease >= 55 ? "Sedang" : ease >= 35 ? "Sulit" : "Sangat sulit";
    return {
      sentences: sentences,
      wordCount: words.length,
      sentenceCount: sentences.length,
      avgWordsPerSentence: Math.round(avgSentence * 10) / 10,
      hardWords: hard,
      easeScore: ease,
      level: level,
      readingMinutes: Math.max(1, Math.round(words.length / 130)) // ~130 wpm careful reading
    };
  }

  // Break one long sentence at clause markers so it can be read in chunks.
  function chunkSentence(sentence, maxWords) {
    maxWords = maxWords || 14;
    var words = String(sentence).split(/\s+/).filter(Boolean);
    if (words.length <= maxWords) return [sentence];
    var markers = { "yang": 1, "dan": 1, "tetapi": 1, "namun": 1, "karena": 1, "sehingga": 1, "agar": 1, "untuk": 1, "dengan": 1, "serta": 1, "atau": 1, "jika": 1, "ketika": 1 };
    var chunks = [], cur = [];
    words.forEach(function (w, i) {
      var bare = w.toLowerCase().replace(/[^a-zà-ÿ-]/g, "");
      if (cur.length >= 7 && markers[bare] && i < words.length - 3) {
        chunks.push(cur.join(" ")); cur = [w];
      } else if (cur.length >= maxWords) {
        chunks.push(cur.join(" ")); cur = [w];
      } else cur.push(w);
    });
    if (cur.length) chunks.push(cur.join(" "));
    return chunks;
  }

  var api = { GLOSSARY: GLOSSARY, splitSentences: splitSentences, wordsOf: wordsOf, syllables: syllables, analyze: analyze, chunkSentence: chunkSentence };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  global.BacaJelasCore = api;
})(typeof window !== "undefined" ? window : globalThis);
