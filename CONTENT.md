# saadinan.com: content handbook

Everything the portfolio says, written as instructions for building it again. It covers what goes on each page, in what order, in English and German, and the rules the words must follow.

This handbook leaves out two things on purpose: the stack (framework, hosting, build tools) and the design (colours, fonts, layout, logo). Choose those freely. What follows is the content only.

The same text is also in `content/*.json`, ready to load into any build. Real images are in `assets/`.

---

## 1. Ground rules (follow on every page)

1. **Who it is for.** Employers in Germany. The page has one job: get them to email about a Werkstudent role, a Praktikum (internship) or a Bachelor thesis.
2. **One action.** Email `hi@saadinan.com`. Every page leads there. Since v2 the close also has a contact form (decided 2026-12-10); it delivers to the same inbox, and the address stays visible beside it.
3. **The name.**
   - Call him **Inan** across the site: logo or wordmark, hero, page titles ("Inan: …").
   - Use the full name **Mohammad Saad Ibna Inan** only "at the end": the footer line, the CV, the CV file names, the Impressum and the privacy page.
4. **Never show:**
   - a phone number (not on any page, not in the CV, not in the PDF);
   - numbers or metrics (users, downloads, stars, percentages);
   - quotes or testimonials;
   - company or client logos;
   - the old address `contact@saadibnainan.tech`.
5. **German level.** Say plainly that his German is A2. Do not round it up.
6. **Two languages.** English at `/`, German at `/de/`, with the same pages in both. Every page links to its twin.
7. **Give credit.**
   - KochiDesk is a fork of PhoneBox by ersinkoc. Say so every time it appears.
   - Second Postcode is "students helping students apply abroad, not an agency". Keep that wording.
8. **Leave gaps visibly empty.** If a fact is not confirmed, show the placeholder ("To confirm" / "Folgt"). Never invent it.
9. **Tone.**
   - Plain, short sentences.
   - Facts over adjectives; no "passionate", "innovative" or "cutting-edge".
   - About 80 words per screen at most.
   - The German was reviewed by a fluent speaker (Inan confirmed 2026-12-10); have new German copy checked the same way.

---

## 2. Pages

| Page | English | German |
|---|---|---|
| Home | `/` | `/de/` |
| PlotaViz case study | `/work/plotaviz/` | `/de/work/plotaviz/` |
| LectureX case study | `/work/lecturex/` | `/de/work/lecturex/` |
| CV | `/cv/` | `/de/cv/` |
| CV PDF | `/cv/Mohammad-Saad-Ibna-Inan-CV.pdf` | `/cv/Mohammad-Saad-Ibna-Inan-Lebenslauf.pdf` |
| Legal notice | `/impressum/` | `/de/impressum/` |
| Privacy | `/privacy/` | `/de/datenschutz/` |
| Not found | `/404` (one page, both languages) | |

---

## 3. Shared parts

### Page title and description (search results, link previews)
| | EN | DE |
|---|---|---|
| Title | Inan: Infotronics student who ships software | Inan: Infotronik-Student, der Software ausliefert |
| Description | Infotronic Systems Engineering student at Rhine-Waal University in Kamp-Lintfort. Open to Werkstudent, internship and Bachelor thesis roles. | Student der Infotronic Systems Engineering an der Hochschule Rhein-Waal in Kamp-Lintfort. Offen für Werkstudenten-, Praktikums- und Bachelorarbeitsstellen. |

Other pages use the form "Page name · Inan".

### Navigation
| | EN | DE |
|---|---|---|
| Name / logo | Inan | Inan |
| Link to the work | Work | Projekte |
| Link to the CV page | CV | Lebenslauf |
| Link to the contact form | Contact | Kontakt |
| Language switch | DE (label: "Deutsch") | EN (label: "English") |
| Email button | Email me | E-Mail |

### Footer
- **Line:** "Mohammad Saad Ibna Inan, Kamp-Lintfort."
- **Links:**
  - GitHub → https://github.com/saadibnainan
  - LinkedIn → https://www.linkedin.com/in/saadibnainan
  - Legal notice / Impressum
  - Privacy / Datenschutz
  - The other language

### For search engines (structured data)
Describe him as a Person:
- **Name:** Mohammad Saad Ibna Inan. **Also known as:** Inan.
- **Email:** hi@saadinan.com.
- **Affiliation:** Hochschule Rhein-Waal. **Place:** Kamp-Lintfort.
- **Profiles:** GitHub and LinkedIn (links above).

---

## 4. Home page, in order

### 4.1 Hero
| | EN | DE |
|---|---|---|
| Headline | Infotronics student who ships software | Infotronik-Student, der Software ausliefert |
| Sentence | I'm Inan, open to Werkstudent, internship and thesis roles. | Ich bin Inan, offen für Werkstudentenstellen, Praktika und Bachelorarbeiten. |
| Main button | Email me → `mailto:hi@saadinan.com` | E-Mail schreiben |
| Second button | CV (PDF) → the CV PDF in this language | Lebenslauf (PDF) |
| Picture | the 3D avatar, cut out: `assets/avatar/avatar-3d-cutout.png` (since 2026-12-10; the flat one is kept) | |
| Picture text (alt) | 3D portrait of Inan in a black cap, sunglasses and a black hoodie, hands in his pockets. | 3D-Porträt von Inan mit schwarzer Kappe, Sonnenbrille und schwarzem Hoodie, die Hände in den Taschen. |

### 4.2 Open to
Heading: **Open to** / **Offen für**. Seven label–value rows:

| EN label | EN value | DE label | DE value |
|---|---|---|---|
| Roles | Werkstudent, internship (Praktikum), Bachelor thesis | Stellen | Werkstudent, Praktikum, Bachelorarbeit |
| Based in | Kamp-Lintfort, NRW | Wohnort | Kamp-Lintfort, NRW |
| Languages | English is my working language. My German is A2, and I am learning. | Sprachen | Meine Arbeitssprache ist Englisch. Mein Deutsch ist auf A2-Niveau, und ich lerne weiter. |
| Start | Available now | Beginn | Ab sofort |
| Hours | Up to 20 hours a week during the semester, full-time in the semester breaks | Stunden | Bis zu 20 Stunden pro Woche im Semester, Vollzeit in den Semesterferien |
| Where | Anywhere in Germany | Arbeitsort | Überall in Deutschland |
| Work permit | Student residence permit; Werkstudent work is allowed | Arbeitserlaubnis | Aufenthaltserlaubnis zum Studium; eine Werkstudententätigkeit ist erlaubt |

On the home page the roles are three links, worded like the first three topics of the contact form and in the same order. Picking one opens the form with that topic selected. Line below: "Pick one to write to me about it." / "Wählen Sie eine Option, um mir dazu zu schreiben." The CV keeps the plain row.

Hours and work permit were confirmed by Inan on 2026-12-10. The CV shows both under **Availability** / **Verfügbarkeit**. Beside the rows sits the Hairline breadboard figure (decoration with a text label; the section reads fully without it).

### 4.3 Work: PlotaViz (lead project 1)
Section heading: **Work** / **Projekte**.

- **Name:** PlotaViz · 2026
- **Line:**
  - EN: A desktop app that picks the right chart for your data, draws it, and hands you the Python that reproduces it.
  - DE: Eine Desktop-App, die das passende Diagramm für Ihre Daten wählt, es zeichnet und den Python-Code dazu liefert.
- **Picture:** `assets/work/plotaviz.webp`.
  - Alt (EN): PlotaViz main window: a sales table on the left, a line chart of units sold by region in the middle, ranked chart suggestions on the right.
  - Alt (DE): PlotaViz-Hauptfenster: links eine Verkaufstabelle, in der Mitte ein Liniendiagramm der Verkäufe nach Region, rechts die vorgeschlagenen Diagramme.
- **Three points:**

  | EN | DE |
  |---|---|
  | It shows the column types it inferred, and you correct them before anything is drawn. | Sie zeigt die erkannten Spaltentypen, und man korrigiert sie, bevor etwas gezeichnet wird. |
  | It ranks the charts that suit the data and says why it chose each one. | Sie ordnet die passenden Diagramme und begründet jede Wahl. |
  | It runs offline. A language model is optional. | Sie läuft offline. Ein Sprachmodell ist optional. |

- **Install line:** `pip install plotaviz`
- **Links:**
  - Open project / Projekt ansehen → the case study.
  - PyPI → https://pypi.org/project/plotaviz
  - Source / Quellcode → https://github.com/saadibnainan/plotaviz

### 4.4 Work: LectureX (lead project 2)
- **Name:** LectureX · 2026
- **Line:**
  - EN: Lectures, rooms and exams in one timetable, for students at Rhine-Waal University.
  - DE: Vorlesungen, Räume und Prüfungen in einem Stundenplan, für Studierende der Hochschule Rhein-Waal.
- **Picture:** `assets/work/lecturex.webp` (the public start page).
  - Alt (EN): LectureX start page: the timetable promise and its four views on the left, the sign-in form on the right.
  - Alt (DE): Startseite von LectureX: links das Versprechen des Stundenplans und seine vier Ansichten, rechts die Anmeldung.
- **Three points:**

  | EN | DE |
  |---|---|
  | Today: the next class, its room and a live countdown. | Heute: die nächste Vorlesung, ihr Raum und ein Countdown. |
  | Week: a time grid that flags overlapping courses. | Woche: ein Zeitraster, das überlappende Kurse markiert. |
  | Calendar: subscribe once and it follows every plan change. | Kalender: einmal abonnieren, und er folgt jeder Planänderung. |

- **Links:**
  - Open project → the case study.
  - Live → https://lecturex.app
- Do not claim campus wayfinding: the live site does not show it.

### 4.5 More work (index)
Heading: **More work** / **Weitere Projekte**. One picture card each: name, one line, year, links. A project with a loop plays it while pointed at. AWS account setup has no screenshot; its card draws the three alarms its write-ups set ($5, $25, $100).

| Name | Year | EN | DE | Links |
|---|---|---|---|---|
| CourseCrate | 2026 | A whole Moodle course in one click. Firefox and Chrome. | Ein ganzer Moodle-Kurs mit einem Klick. Firefox und Chrome. | Firefox add-on https://addons.mozilla.org/en-US/firefox/addon/coursecrate/ · Source https://github.com/saadibnainan/CourseCrate |
| KochiDesk | 2026 | An old Android phone as a desk panel. A fork of PhoneBox by ersinkoc. | Ein altes Android-Handy als Schreibtisch-Panel. Ein Fork von PhoneBox von ersinkoc. | Source https://github.com/saadibnainan/KochiDesk |
| UniCard | 2026 | HSRW university cards in one place. | Die Karten der HSRW an einem Ort. | Live https://hsrwunicard.vercel.app · Source https://github.com/saadibnainan/hsrwUniCard |
| find-repo | 2026 | Any GitHub user's repositories, token kept server-side. | Repositories beliebiger GitHub-Nutzer, das Token bleibt auf dem Server. | Source https://github.com/saadibnainan/find-repo |
| scraperX | 2026 | A Linux scraper that runs JavaScript and retries. | Ein Linux-Scraper, der JavaScript ausführt und wiederholt. | Source https://github.com/saadibnainan/scraperX |
| jsonbrut | 2026 | A JSON viewer and editor, no dependencies. | Ein JSON-Viewer und -Editor ohne Abhängigkeiten. | Live https://saadibnainan.github.io/jsonbrut/ · Source https://github.com/saadibnainan/jsonbrut |
| AWS account setup | 2025 | IAM users, a budget and billing alarms, written up. | IAM-Nutzer, Budget und Abrechnungsalarme, dokumentiert. | Source https://github.com/saadibnainan/aws-iam-user-setup |

**Skills chip** (What I work with / Womit ich arbeite): line under the heading "Pick a skill to see where I used it." / "Wählen Sie eine Fähigkeit, um zu sehen, wo ich sie eingesetzt habe." Which project uses what is `content/skills-used.json`, checked against each project's code on 2026-12-24. Only list a project there if its own code uses the skill. KochiDesk is left out: most of its code comes from PhoneBox. Skills from coursework stay unlinked.

### 4.6 Experience
Heading: **Experience** / **Erfahrung**. Newest first.

Ongoing roles first, then ended ones.

| When (EN / DE) | What (EN / DE) | Where (EN / DE) |
|---|---|---|
| Sep 2023 to now / Seit Sep. 2023 | Business Development Executive | Inument Solutions, Singapore (remote) / Singapur (remote) |
| 2026 | Co-founder / Mitgründer | VintCode |
| 2026 | Founder / Gründer | Second Postcode: students helping students apply abroad, not an agency / Studierende helfen Studierenden bei der Bewerbung im Ausland, keine Agentur |
| Nov 2025 to Nov 2026 / Nov. 2025 bis Nov. 2026 | Elected member, student council (FSR) / Gewähltes Mitglied im Fachschaftsrat (FSR) | Rhine-Waal University / Hochschule Rhein-Waal |
| Expected 2028 / Voraussichtlich 2028 | B.Sc. Infotronic Systems Engineering | Rhine-Waal University, Kamp-Lintfort / Hochschule Rhein-Waal, Kamp-Lintfort |
| 2025 | Certificate: Optimizing Processes with AI / Zertifikat: Optimizing Processes with AI | Computacenter |

On the home page all six rows sit together. On the CV the last two go under **Education** / **Ausbildung**.

### 4.7 What I work with
Heading: **What I work with** / **Womit ich arbeite**. Four groups:

| Group (EN / DE) | Items (EN) | DE differences |
|---|---|---|
| Programming / Programmierung | Python, TypeScript, JavaScript, Java, C for microcontrollers | C für Mikrocontroller |
| Building / Entwicklung | React, Next.js, Node.js, PySide6, Playwright | |
| Data and signals / Daten und Signale | pandas, Polars, Plotly, Statistics, Signals and systems, Sampling and FFT, Octave | Statistik, Signale und Systeme, Abtastung und FFT |
| Systems / Systeme | Linux, Git, AWS, RTOS, Secure boot, Side-channel analysis, Raspberry Pi | Secure Boot, Seitenkanalanalyse |

### 4.8 Close (the email, once more)
| | EN | DE |
|---|---|---|
| Heading | Write to me | Schreiben Sie mir |
| The address, large | hi@saadinan.com (a mailto link) | same |
| Copy button | Copy address → after the click: Copied | Adresse kopieren → Kopiert |
| CV links | CV in English (PDF) · Lebenslauf auf Deutsch (PDF) | same, both always shown |

- Show the address as plain text too, so people on phones can long-press to copy it.
- If the browser can't copy, select the address instead.

### 4.9 Footer
See section 3.

---

## 5. Case study pages

Each case page has these parts, in this order:
1. Title.
2. Line.
3. The picture.
4. **The problem** / **Das Problem**.
5. PlotaViz only: **Try it** / **Ausprobieren**, PlotaViz's own results for its sample files (`scripts/export-demo.py`; never write or adjust them by hand).
6. **What it does** / **Was es kann**: four short parts (the tables below).
7. **How it is built** / **Wie es gebaut ist**: four engineering decisions, each with its reason (`decisions` in `content/cases.json`). Every one was checked against the project's source on 2026-12-24; check again before changing one.
8. Stack sentence, loop, links.
9. **Next project** / **Nächstes Projekt**, and **All work** / **Alle Projekte**.
10. **Write to me** / **Schreiben Sie mir**: the address, copy button, and a link to the contact form.

Pictures: PlotaViz's dark main window, and the week view of the LectureX mock-up, always with the note "Mock-up with example data, not a screenshot."

### PlotaViz
- **Title:**
  - EN: PlotaViz: the right chart, and the code behind it
  - DE: PlotaViz: das passende Diagramm und der Code dazu
- **Description (for search):**
  - EN: A desktop app that cleans a dataset, picks the charts that suit it, says why, and exports a Python script that reproduces the chart.
  - DE: Eine Desktop-App, die Daten bereinigt, passende Diagramme auswählt, die Wahl begründet und ein Python-Skript exportiert, das das Diagramm nachbaut.
- **Problem:**
  - EN: Most plotting tools ask for the chart first. PlotaViz starts from the data.
  - DE: Die meisten Werkzeuge fragen zuerst nach dem Diagramm. PlotaViz beginnt bei den Daten.
- **Parts:**

  | EN head | EN body | DE head | DE body |
  |---|---|---|---|
  | Types first | Columns are typed before anything is drawn, and you can correct them. | Erst die Typen | Spalten werden typisiert, bevor etwas gezeichnet wird, und sind korrigierbar. |
  | Charts with reasons | Suitable charts are ranked, each with one sentence on why. | Diagramme mit Begründung | Passende Diagramme werden gereiht, jedes mit einem Satz zum Warum. |
  | Code to take away | Export an image, an offline page, or a Python script that runs without PlotaViz. | Code zum Mitnehmen | Export als Bild, Offline-Seite oder Python-Skript, das ohne PlotaViz läuft. |
  | Honest with big files | Large files are sampled, and the chart says so. | Ehrlich bei großen Dateien | Große Dateien werden gesampelt, und das Diagramm sagt es. |

- **Stack sentence:**
  - EN: Python, PySide6, pandas, Polars, Plotly, matplotlib. MIT, on PyPI.
  - DE: … MIT, auf PyPI.
- **Links:** PyPI, Source (as in 4.3).

### LectureX
- **Title:**
  - EN: LectureX: one timetable for Rhine-Waal students
  - DE: LectureX: ein Stundenplan für Studierende der HSRW
- **Description:**
  - EN: Lectures, rooms and exams in one timetable for students of Rhine-Waal University, with a today view, a week grid and a calendar feed.
  - DE: Vorlesungen, Räume und Prüfungen in einem Stundenplan für Studierende der Hochschule Rhein-Waal, mit Heute-Ansicht, Wochenraster und Kalender-Abo.
- **Problem:**
  - EN: A semester's plan is spread across course lists, room changes and exam dates. LectureX puts yours in one place.
  - DE: Der Semesterplan verteilt sich auf Kurslisten, Raumänderungen und Prüfungstermine. LectureX bringt den eigenen an einen Ort.
- **Parts:**

  | EN head | EN body | DE head | DE body |
  |---|---|---|---|
  | Today | The next class, its room and a live countdown, with the notes that belong to it. | Heute | Die nächste Vorlesung, ihr Raum und ein Countdown, mit den passenden Notizen. |
  | Week | A real time grid of the week, with overlapping courses flagged. | Woche | Ein echtes Zeitraster der Woche, überlappende Kurse sind markiert. |
  | Notes | Private notes per class or date; the next ones wait on Today. | Notizen | Private Notizen pro Vorlesung oder Datum; die nächsten warten unter Heute. |
  | Calendar | Subscribe once, and your own calendar app follows every plan change. | Kalender | Einmal abonnieren, und die eigene Kalender-App folgt jeder Planänderung. |

- **Stack sentence:**
  - EN: Next.js, Prisma and Postgres, with accounts. Live at lecturex.app.
  - DE: Next.js, Prisma und Postgres, mit Konten. Live unter lecturex.app.
- **Links:** Live.

---

## 6. CV page and PDFs

Build the CV from the same content as the site, so the two never disagree. It must print to **one A4 page**. Provide two PDFs:
- `Mohammad-Saad-Ibna-Inan-CV.pdf` (English)
- `Mohammad-Saad-Ibna-Inan-Lebenslauf.pdf` (German)

Contents, in order:
1. **Name:** Mohammad Saad Ibna Inan (page title: "CV: Mohammad Saad Ibna Inan" / "Lebenslauf: Mohammad Saad Ibna Inan").
2. **Lead:** Infotronics student who ships software. Werkstudent, internship (Praktikum), Bachelor thesis.
3. **Contact line:** hi@saadinan.com · saadinan.com · github.com/saadibnainan · linkedin.com/in/saadibnainan · Kamp-Lintfort, NRW, Germany (Deutschland). **No phone.**
4. **Link:** Download the PDF / PDF herunterladen (screen only).
5. **Experience / Berufserfahrung:** the first four rows of 4.6.
6. **Education / Ausbildung:** the B.Sc. and the Computacenter certificate.
7. **Projects / Projekte:** all nine projects, name, year and one line each (PlotaViz and LectureX first, then the index).
8. **Skills / Kenntnisse:** the four skill groups, "Group: items".
9. **Languages / Sprachen:** the same Languages sentence as in 4.2.
10. **Availability / Verfügbarkeit:** hours and work permit from 4.2.

**ATS rules (applicant tracking systems), decided 2026-12-10.** The CV is read by parsers before people:
- One column. Each date sits inline right after its entry ("Title, Employer · Sep 2023 – Present"; "PlotaViz (2026): …"), never in a date column, not even right-aligned: a column makes the PDF text list all dates apart from their jobs.
- Standard section names (the list above), not the site's own headings ("Work", "What I work with").
- Ranges as "Start – End", open ranges end in "Present" / "heute"; the CV converts the site's "to now" / "Seit" itself.
- The PDF is tagged with section bookmarks and has no Type 3 fonts (every weight used is loaded; the build fails otherwise).

The old V1 CV PDF is a source to read only. Never publish it or commit it.

---

## 7. Legal notice (Impressum)

These are drafts, not legal advice. The German version is binding; the English page says so and links to it.

- **Intro:**
  - EN: Information under § 5 of the German Digital Services Act (DDG).
  - DE: Angaben gemäß § 5 Digitale-Dienste-Gesetz (DDG).
- **Responsible for this website / Verantwortlich für diese Website:**
  - Mohammad Saad Ibna Inan, then the postal address. Decided 2026-12-24: Inan's own address, on the two Impressum pages only (this replaces the c/o plan of 2026-12-10).
  - The lines live in `.address.local`, which is git-ignored because this repo is public. Never write the address in a tracked file. `check-content` fails if it appears on any other page.
- **Contact / Kontakt:**
  - EN: Email: hi@saadinan.com · Contact form: on the homepage (link to /#contact)
  - DE: E-Mail: hi@saadinan.com · Kontaktformular: auf der Startseite (Link auf /de/#contact)
- **Search:** the site is indexable; the two Impressum pages stay `noindex` and out of the sitemap (`public/_headers`, `astro.config.mjs`).
- **Responsible for content / Verantwortlich für den Inhalt:**
  - EN: Mohammad Saad Ibna Inan, at the address above (§ 18 (2) MStV).
  - DE: Mohammad Saad Ibna Inan, Anschrift wie oben (§ 18 Abs. 2 MStV).

---

## 8. Privacy page (Datenschutz)

Title: **Privacy** / **Datenschutzerklärung**. It has six parts. v2 adds a seventh, **Contact form** / **Kontaktformular** (Worker, Resend, Turnstile), and names media.saadinan.com under Hosting; the live wording is in `content/site.json`. Change the parts if the hosting or email setup changes.

| EN | DE |
|---|---|
| **Who is responsible.** Mohammad Saad Ibna Inan, contact as in the legal notice, email hi@saadinan.com. | **Verantwortlicher.** Mohammad Saad Ibna Inan, Kontakt wie im Impressum, E-Mail hi@saadinan.com. |
| **Hosting.** This site is served by Cloudflare, Inc. (101 Townsend St, San Francisco, CA 94107, USA). To deliver a page, Cloudflare processes technical data of your request, such as your IP address, the time and the page asked for, and may keep it briefly in logs for security. The legal basis is Art. 6 (1) (f) GDPR: the legitimate interest in a secure, working website. Cloudflare is certified under the EU-US Data Privacy Framework. | **Hosting.** Diese Website wird von Cloudflare, Inc. (101 Townsend St, San Francisco, CA 94107, USA) ausgeliefert. Dabei verarbeitet Cloudflare technische Daten Ihrer Anfrage, etwa Ihre IP-Adresse, den Zeitpunkt und die aufgerufene Seite, und speichert sie zur Sicherheit kurzzeitig in Logs. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO: das berechtigte Interesse an einer sicheren, funktionierenden Website. Cloudflare ist unter dem EU-US Data Privacy Framework zertifiziert. |
| **Statistics.** The site uses Cloudflare Web Analytics, which counts page views without cookies and without building profiles of visitors. Legal basis: Art. 6 (1) (f) GDPR. | **Statistik.** Die Website nutzt Cloudflare Web Analytics. Es zählt Seitenaufrufe ohne Cookies und ohne Profile von Besucherinnen und Besuchern. Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO. |
| **Email.** When you write to hi@saadinan.com, the message is passed on by Cloudflare Email Routing and stored in a Google mailbox (Google Ireland Ltd.). I use it only to answer you, and delete it when it is no longer needed. Legal basis: Art. 6 (1) (b) and (f) GDPR. | **E-Mail.** Wenn Sie an hi@saadinan.com schreiben, wird die Nachricht über Cloudflare Email Routing weitergeleitet und in einem Postfach bei Google (Google Ireland Ltd.) gespeichert. Ich nutze sie nur, um Ihnen zu antworten, und lösche sie, wenn sie nicht mehr gebraucht wird. Rechtsgrundlage: Art. 6 Abs. 1 lit. b und f DSGVO. |
| **No cookies, no third-party fonts.** The site sets no cookies. Fonts and images are served from this site. Links to GitHub, LinkedIn and other sites are plain links: nothing is loaded from them until you follow one. | **Keine Cookies, keine fremden Schriften.** Die Website setzt keine Cookies. Schriften und Bilder kommen von dieser Website. Links zu GitHub, LinkedIn und anderen Seiten sind einfache Links: Von dort wird erst etwas geladen, wenn Sie einem Link folgen. |
| **Your rights.** You have the right of access, rectification, erasure, restriction and data portability, and the right to object (Art. 15 to 21 GDPR). You can complain to a supervisory authority, for example the State Commissioner for Data Protection and Freedom of Information of North Rhine-Westphalia (LDI NRW). | **Ihre Rechte.** Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung und Datenübertragbarkeit sowie ein Widerspruchsrecht (Art. 15 bis 21 DSGVO). Sie können sich bei einer Aufsichtsbehörde beschweren, etwa bei der Landesbeauftragten für Datenschutz und Informationsfreiheit Nordrhein-Westfalen (LDI NRW). |

EN closing line: "The German version is the binding one: Datenschutzerklärung."

Before launch, check three things:
- **Statistics:** keep that paragraph only if Web Analytics is really switched on.
- **Cloudflare:** confirm its Data Privacy Framework certification.
- **Email path:** confirm the Google Ireland mail route.
- Decide whether the Impressum needs a second quick contact channel besides email. A phone is ruled out.

---

## 9. Not-found page (404)

Show both languages on one page. Use the avatar, and keep the page out of search results.

| | EN | DE |
|---|---|---|
| Heading | Page not found | Seite nicht gefunden |
| Line | This page does not exist, or it moved. | Diese Seite gibt es nicht, oder sie ist umgezogen. |
| Link | Go to the homepage | Zur Startseite |

---

## 10. Pictures (in `assets/`)

| File | What | Use |
|---|---|---|
| `avatar/avatar-flat-cutout.png` | Flat illustrated portrait, background removed | Hero, link-preview image |
| `avatar/avatar-3d.jpg` | 3D portrait | Optional (404 or About) |
| `work/plotaviz.webp` | PlotaViz 0.3.0 main window with a sales dataset | Not used since 2026-12-24 |
| `work/lecturex.webp` | lecturex.app public start page | Not used since 2026-12-24 |
| `work/plotaviz-dark.webp` | PlotaViz main window, dark, with a sales dataset | PlotaViz case page, link preview |
| `work/lecturex-week.webp` | Week view from the LectureX showcase video (mock-up) | LectureX case page, link preview |
| `work/coursecrate.webp` | CourseCrate store screenshot (Moodle demo site) | More work |
| `work/findrepo.webp` | find-repo start page | More work |

Metadata has been stripped from both avatars. Take new pictures only from public pages or the real apps.

---

## 11. Still missing (fill in before launch)

Filled on 2026-12-10: start (available now), venture years (2026), German review (Claude first, then a fluent speaker, confirmed 2026-12-10), phone tests in in-app browsers and a real contact-form message (Inan, 2026-12-10), privacy notice rewritten, Cloudflare Web Analytics on. Where: anywhere in Germany.

1. **Facts to confirm:** Kamp-Lintfort as the location.
2. **Possible additions:** whether Daffodil International University, the University of Minnesota certificate, Bengali (native) and Cloudflare experience belong on the site. They are off for now.
