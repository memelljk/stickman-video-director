# Kru animasi

Sembilan agen pribadi. Masing-masing satu tugas dalam pembuatan video animasi stickman.

| Agen | Tugas |
| --- | --- |
| `sutradara` | Mengunci brief, gaya, rasio, dan urutan kerja |
| `penulis-naskah` | Menulis naskah berketukan |
| `storyboard` | Mengubah naskah menjadi daftar shot |
| `desain-karakter` | Mengunci rupa tokoh dan properti |
| `animator` | Merencanakan gerak, kontak, dan kamera |
| `pengisi-suara` | Menyiapkan naskah bacaan dan arah suara |
| `suara-musik` | Menyusun musik, efek, dan suasana |
| `caption` | Menulis teks layar yang mengikuti ucapan |
| `editor-qc` | Memeriksa kelengkapan dan kelayakan paket |

Alur: sutradara → penulis-naskah → storyboard → desain-karakter → animator → pengisi-suara → suara-musik → caption → editor-qc.

Skill render video tetap di `skills/directing-stickman-videos/`. Agen ini menyusun paket peran masing-masing. Render penuh memakai skill itu.

## Coba satu agen

```bash
cd agents/sutradara
npx --yes @grok/agent-sdk@0.8.7 validate --dir .
npx --yes @grok/agent-sdk@0.8.7 tool call crew_brief --dir . --input '{"topic":"kenapa langit biru"}'
```

Ganti `sutradara` dengan slug peran lain. Jangan `serve` folder `agents/` sekaligus: satu proses hanya untuk satu folder agen.
