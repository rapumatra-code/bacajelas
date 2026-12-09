# Paket submit BacaJelas — 2 kontes kecil (siap, tinggal langkah Rama)

Dibangun 2026-12-09. Tes: `node tests/core.test.js` → 10/10.
Earnings saat ini: **US$0** (belum tersubmit; Devpost Raknight sudah join kedua kontes, repo publik live — sisa langkah Rama di RAMA_STEPS.md, mutakhir 10 Des 2026).

## Target 1 — Hack4Service: AccessHack (Devpost)
- URL: https://hack4service-neurohack.devpost.com/
- Hadiah: **US$20 / US$10 / US$5** tunai, 1 pemenang per tempat
- Deadline: **18 Des 2026 17:00 ET = 19 Des 2026 05:00 WIB**
- Eligibilitas: worldwide, individu/tim, semua level; **AI-generated content
  diizinkan eksplisit** di halaman resmi. Tanpa interview/Q&A.
- Wajib: project link publik, deskripsi, **≥3 screenshot**, tech stack, source link.
  Video demo opsional.
- Catatan risiko: penyelenggara kecil (2 judge tercantum), kredibilitas payout
  belum terbukti — perlakukan sebagai lotre murah, bukan kepastian.

## Target 2 — ConstructEd 2026 (Devpost, LeapOn)
- Hadiah: **US$250 / US$150 / US$100** tunai
- Deadline: ±21 hari dari 9 Des 2026 (≈30 Des 2026; **verifikasi tanggal persis
  di halaman Devpost resmi sebelum submit**)
- Eligibilitas: student/builder/creator/entrepreneur; **AI assistants &
  coding agents diizinkan eksplisit**. Satu-satunya item wajib: project
  write-up; repo GitHub publik + prototype link disarankan.
- BacaJelas masuk tema educational technology / akses belajar.

## Langkah Rama (mutakhir 10 Des 2026 — detail di RAMA_STEPS.md)
1. ✅ Devpost jadi + Join Hack4Service & ConstructEd; ✅ repo publik
   rapumatra-code/bacajelas live dengan 3 screenshot.
2. (Opsional ±1 menit) Aktifkan GitHub Pages (Settings → Pages → main /root)
   untuk project link live; token Muse tidak punya izin Pages (403).
3. Submit di Devpost dengan teks di bawah + 3 screenshot sebelum
   19 Des 2026 05:00 WIB; ConstructEd aset sama, verifikasi tanggal persis.

## Teks Devpost (copy-paste)

**Project name:** BacaJelas — Accessible Indonesian Reader
**Tagline:** Paste dense Indonesian official text; read it big, hear it aloud,
and see every hard word explained in plain language. Offline, no account.

**About / Inspiration:** Indonesian school letters and government announcements
routinely pack 40+ words and a dozen loanwords into one sentence. For dyslexic
students, low-vision parents, and elderly readers, that density is the barrier
to education and services — not ability. Paid accessibility apps and
account-based tools add cost and connectivity barriers on low-end phones.

**What it does:** Adjustable font size/spacing, three themes including
high-contrast black/yellow, automatic breaking of long sentences into short
clauses, Indonesian text-to-speech with live sentence highlighting, automatic
detection of 50+ bureaucratic hard words with plain meanings, and a 0–100
readability score. Everything runs locally and offline; private documents
never leave the device.

**How we built it:** Vanilla HTML/CSS/JS, zero dependencies. Pure-function core
(sentence splitting, syllable estimation, readability scoring, clause
chunking, glossary) shared between the page and a Node test suite (10/10 tests).
Web Speech API for Indonesian TTS. Built with AI assistance, disclosed.

**Challenges:** Indonesian has no standard readability formula, so we tuned an
ease score from sentence length, syllable density, and hard-word count, and
validated that bureaucratic samples score far below plain text. Clause
chunking had to split at natural markers without losing or reordering words —
covered by tests.

**Accomplishments:** A genuinely usable tool in one file, accessible itself
(keyboard navigation, skip link, aria-live, 48px targets, reduced-motion
support), private by design.

**What's next:** Bigger glossary, regional-language samples, installable PWA.

**Built with:** HTML, CSS, JavaScript, Web Speech API, Node.js (tests)
