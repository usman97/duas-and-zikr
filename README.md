# Duas and Zikr

A phone-friendly dua flashcard app with a tasbeeh counter, built for daily use and for Hajj and Umrah.

**Live app:** https://usman97.github.io/duas-and-zikr/ (on iPhone: open in Safari → Share → Add to Home Screen; it works offline after the first visit)

## Features

- **Dua flashcards.** Tap a card for the next dua, swipe right to go back, and pick a category from the ☰ menu (All duas, Hajj & Umrah, Travelling, Masjid, and 19 Quranic categories).
- **Arabic, English and Urdu.** Arabic in Indo-Pak (Pakistani) or Madani script; English, Urdu or both translations.
- **Listen.** Quranic duas are recited by your choice of Sheikh Abdur-Rahman as-Sudais, Sheikh Mishary Alafasy or Sheikh Saud ash-Shuraym. Duas that are part of an ayah are trimmed to the dua words only. Each word is highlighted as it is recited. Hadith duas use the phone's built-in Arabic voice.
- **Tap a word.** Tap any word of a Quranic dua to hear it and see its English meaning and transliteration.
- **Home screen.** Today's morning and evening zikr status, streak, a Continue button and large tiles for every feature.
- **Guides.** Step-by-step Hajj and Umrah guide for Umrah only, Tamattuʿ, Qiran and Ifrad, with the duas for each step, notes where scholars differ, and tick-off progress. Also Salat al-Istikhara (Bukhari 1166) Salat al-Hajat (Tirmidhi 479, with a note on its weak chain) and Tahajjud (Bukhari 1120, 1145, 1147 and others), including a well-known night dua clearly marked as not a hadith.
- **Night zikr.** The Sunnah bedtime routine (Al-Mulk, Ayat al-Kursi, end of Al-Baqarah, the three Quls, bedtime tasbih and the sleeping duas, each with its hadith reference), plus an optional, clearly labelled darood from Dala'il al-Khayrat.
- **Skip a step / edit steps.** In multi-step zikr sets, skip the current step or turn steps off permanently (e.g. optional ones); saved on the phone and included in Backup.
- **Tawaf and Saʿi counter.** A large one-hand tap counter for 7 rounds or laps, with the duas for each.
- **My Dua List.** Your own duas and the names of people to pray for, ticked off any day (especially on the Day of Arafah). Duas and people are in separate tabs. Your duas form a numbered, searchable list, and “Pray through all” shows them one at a time in a full card (Arabic, screenshot, translation, source) with Edit and Delete.
- **Add your own duas.** Save a dua from a screenshot (chosen from Photos or pasted from the clipboard) or pasted Arabic text, with optional translations and source, to My Dua List or to any category, including new categories you create. Screenshots stay on the phone (IndexedDB) and are included in Backup.
- **Share a dua.** Send any dua as an image or as text to WhatsApp or any other app, or copy the text.
- **Favourites, memorize mode and text size.** Star any dua; the Memorize button hides the Arabic and translation so you can recite from memory; Listen can repeat 1–10 times; text comes in Normal, Large or Extra large.
- **Light and dark mode.** Dark, a soft low-glare Light, or Auto (the default, which follows the phone and turns dark at sunset when the phone's appearance is set to Automatic), with a quick sun/moon toggle on every screen.
- **Accessible.** Text passes WCAG contrast in light and dark mode, every control has a 44pt tap area, buttons respond on touch, and the app follows the phone's Increase Contrast, Reduce Motion and Reduce Transparency settings. Form errors appear under the field that caused them.
- **Home Screen guide.** On a first visit from a phone browser, a step-by-step guide (iPhone and Android) shows how to add the app to the Home Screen. It can be reopened from Settings.
- **Backup.** Save everything to a file and restore it on a new phone.
- **Tasbeeh counter.** Morning and evening zikr, after-salah 33·33·34, everyday zikr and custom zikr (with optional Arabic text, editable and deletable), with targets, a completion screen, daily ✓ marks, a streak and 7-day totals. Every zikr has a Listen button: Ayat al-Kursi, Al-Ikhlas, Al-Falaq and An-Nas play the chosen reciter, and the rest use the phone's Arabic voice.
- **Private and offline.** No account, no tracking, no server. Settings and counts are stored only on your phone (browser storage).

## Content sources and credits

This is a free, non-commercial project for personal study and worship. All Quranic text, recitations and word-by-word data belong to their respective owners and are credited below. **None of the third-party content is covered by any licence this repository may grant for its own code.**

| Content | Source | Terms / notes |
|---|---|---|
| Madani (Uthmani) Quran text | [Tanzil Project](https://tanzil.net), via the [`quran-json`](https://github.com/risan/quran-json) package | Tanzil text may be copied and distributed verbatim but must not be changed, and must credit and link to tanzil.net. Duas are verbatim excerpts. `quran-json` is CC BY-SA 4.0 (© Risan Bagja Pradana). |
| Indo-Pak Quran text and the Indo-Pak font (`indopak.woff2`) | [QuranWBW](https://quranwbw.com) ([marwan/indopak-quran-text](https://github.com/marwan/indopak-quran-text)) | Text verified by QuranWBW against the King Fahd Glorious Quran Printing Complex Nastaleeq mushaf. Used unmodified, with credit. |
| Ayah recitations (`audio/`, `audio-alafasy/`, `audio-shuraym/`) | [Quran.com](https://quran.com) (Quran Foundation) / [EveryAyah](https://everyayah.com) | Recitations by Sheikh Abdur-Rahman as-Sudais, Sheikh Mishary Rashid Alafasy and Sheikh Saud ash-Shuraym. Rights belong to the reciters and their publishers. Clips are trimmed to the dua words; the recitation itself is not altered. Used for non-commercial study only. |
| Word timings (for trimming and highlighting) | [Quran.com API](https://api-docs.quran.foundation) (Quran Foundation) | Used to locate word boundaries in the recitations above. |
| Word-by-word audio (`wbw/`), meanings and transliteration | [Quran.com](https://quran.com) (Quran Foundation); meanings and transliteration via the [`@kmaslesa/holy-quran-word-by-word-full-data`](https://www.npmjs.com/package/@kmaslesa/holy-quran-word-by-word-full-data) package (ISC) | Word clips are combined into one file per dua for offline use; audio is not otherwise altered. Non-commercial use only. |
| Quranic duas, their selection and Urdu translations | Hidaya class dua booklet | Shared for personal study. English translations were written for this app from the booklet's translations. |
| Hajj, Umrah, travel and masjid duas | Sahih al-Bukhari, Sahih Muslim, Abu Dawud, Tirmidhi, al-Bayhaqi (references shown on each card) | Hadith texts are classical works in the public domain; translations written for this app. |
| Fonts: Amiri, Figtree, Noto Nastaliq Urdu | [Google Fonts](https://fonts.google.com) | SIL Open Font License 1.1, loaded from Google Fonts. |

### Use and takedown

- This app must not be sold, and the third-party content above must not be reused commercially. If you fork it, keep these credits and check each source's terms yourself.
- If you are a rights holder and want any content credited differently or removed, please [open an issue](https://github.com/usman97/duas-and-zikr/issues) and it will be addressed promptly.
- Please report any error in the Quranic text, recitation or translations by opening an issue. Corrections to the Indo-Pak text should also be reported to QuranWBW.

## Project structure

```
index.html            the whole app (HTML, CSS, JS and dua data)
sw.js                 offline support (caches the app and all audio)
manifest.webmanifest  home-screen app settings
indopak.woff2         Indo-Pak Quran font (QuranWBW)
audio*/               trimmed dua recitations, one folder per reciter
wbw/                  word-by-word audio, one file per dua
icons/                home-screen icons
```

No build step: GitHub Pages serves the files as they are.
