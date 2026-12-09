const assert = require("node:assert");
const C = require("../core.js");
let n = 0; const t = (name, fn) => { fn(); n++; console.log("ok", name); };

t("splitSentences basic", () => {
  assert.deepStrictEqual(C.splitSentences("Halo dunia. Apa kabar? Baik!"), ["Halo dunia.", "Apa kabar?", "Baik!"]);
});
t("splitSentences empty", () => assert.deepStrictEqual(C.splitSentences("  "), []));
t("splitSentences keeps times and thousands intact", () => {
  assert.deepStrictEqual(C.splitSentences("Rapat pukul 08.00 di aula. Bawa 1.000 rupiah."),
    ["Rapat pukul 08.00 di aula.", "Bawa 1.000 rupiah."]);
});
t("wordsOf strips punctuation", () => assert.deepStrictEqual(C.wordsOf("Halo, dunia! 123"), ["halo", "dunia"]));
t("syllables", () => { assert.strictEqual(C.syllables("baca"), 2); assert.strictEqual(C.syllables("sekolah"), 3); });
t("analyze finds hard words with meanings", () => {
  const a = C.analyze("Implementasi kurikulum ini signifikan untuk literasi.");
  const words = a.hardWords.map(h => h.word);
  assert.ok(words.includes("implementasi") && words.includes("kurikulum") && words.includes("literasi"));
  assert.ok(a.hardWords.every(h => h.meaning.length > 2));
});
t("analyze easy text scores higher than bureaucratic text", () => {
  const easy = C.analyze("Saya pergi ke pasar. Saya beli beras. Ibu masak nasi.");
  const hard = C.analyze("Berdasarkan hasil evaluasi dan analisis komprehensif terhadap implementasi kurikulum, sekolah akan memfasilitasi program pemberdayaan literasi yang signifikan bagi peserta didik, sehingga partisipasi orang tua dalam mendukung aksesibilitas pembelajaran yang berkelanjutan dapat ditingkatkan secara optimal.");
  assert.ok(easy.easeScore > hard.easeScore, easy.easeScore + " > " + hard.easeScore);
});
t("chunkSentence splits long sentence, keeps all words", () => {
  const s = "Sekolah akan mengadakan pertemuan dengan orang tua pada hari Senin pagi untuk membahas hasil belajar anak selama satu semester penuh di aula utama";
  const chunks = C.chunkSentence(s);
  assert.ok(chunks.length >= 2);
  assert.strictEqual(chunks.join(" ").split(/\s+/).length, s.split(/\s+/).length);
});
t("chunkSentence leaves short sentence alone", () => {
  assert.deepStrictEqual(C.chunkSentence("Saya suka membaca."), ["Saya suka membaca."]);
});
t("readingMinutes at least 1", () => assert.ok(C.analyze("Halo.").readingMinutes >= 1));
console.log(n + "/" + n + " tests passed");
