# The study site: all six subjects on one page

A static practice site for the exam question banks, built to take the remaining subjects as their material arrives.

## Subjects

The home screen lists the six subjects in exam order, with the exam date on each card:

| Code | Subject | Exam | Status |
| --- | --- | --- | --- |
| PC306 | Organic Chemistry III | 24 Dec | live, 158 questions |
| MD305 | Physiology | 29 Dec | live, 210 questions and 45 flashcards |
| PG303 | Pharmacognosy II | 4 Jan | waiting for lecture files |
| PT303 | Pharmaceutics I | 10 Jan | waiting for lecture files |
| PC305 | Analytical Chemistry III | 14 Jan | live, 559 questions and 140 flashcards |
| UR304 | Entrepreneurship | 17 Jan | waiting for lecture files |

## Inside a subject

Every subject page carries the same controls:

- **Global exam** - all of that subject's questions in one shuffled pass (PC305 also brings its flashcards into the global pass).
- **Shuffle section** - reshuffles the current section and clears the answers in it.
- **Mistakes exam** - builds a set from every question answered wrong so far, and says "No mistakes yet" when there are none.
- **Restart section** / **Restart all** - two taps to confirm, then clears the answers.
- **Fullscreen**.
- **Dark mode** - the moon/sun toggle, remembered in this browser.
- **Quiz / Flashcards** - two modes. Quiz shows MCQs and true/false with the correct option green, a wrong pick red, and the explanation under it. Flashcards is a flip card with its own Prev / Next and a 1 / N counter (PC305 only, the other bank has no flashcards).
- **Previous / Next** on every question, disabled at the ends, plus a numbered dot grid that marks answered and correct questions and jumps to one.
- Each section in the strip shows how many questions (or cards) it holds, and the header shows the subject's total.
- Every question keeps the source it came from, and every answer keeps its explanation.

Progress saves in the browser (localStorage), per device and per subject. No account, no tracking, no network requests.

## Inside PC306

- 158 multiple-choice questions grouped by lecture in course order: Spectroscopy (IR), 1H-NMR, 13C NMR, heterocyclic nomenclature (the two Lecture 5 and Lecture 6 decks, 24 questions written on 20 Dec from those slides), six-membered heterocycles (two lectures), mass spectrometry, five-membered heterocycles, quinoline/isoquinoline/diazines, plus two "extra" sets written on 20 Dec from the same slides (13 and 16 questions), a small "across lectures" set and one Guareschi item that no lecture file covers.
- Options are shown in a stable per-question order that is not the stored order, so the correct answer is not always in the same place.
- Every question shows the booklet page it came from, and the 6 answers that were worked out rather than printed say so.

## Inside PC305

- 559 multiple-choice and true/false questions over nine sections: Redox fundamentals (73), equilibria and indicators (83), permanganometry (70), the iodine system and copper (121), iodine applications (54), potentiometry (61), conductometry (45), calculations and curves (29), lab experiments (23).
- 140 flashcards over the same nine sections, tagged Define / Give Reason / Complete / Essay / Calculation / Write Equation.
- Every item carries its source (lecture, or the doctor's question number) and every answer carries its explanation.

## Inside MD305

- 210 questions and 45 flashcards over eleven sections, built on 27 Dec from the question files he sent (Final Questions, Batroo5a and the per-chapter bank) and from Dr Shebl's GI, renal and respiration lectures.
- Sections: GIT 1 wall, nerves and motility (18); GIT 2 secretion and hormones (25); GIT 3 absorption, bile and disorders (24); Renal 1 structure and filtration (19); Renal 2 tubular reabsorption and secretion (25); Renal 3 hormones, acid-base and kidney disease (19); Renal 4 the diuretic classes (8); Respiration 1 mechanics and lung volumes (22); Respiration 2 blood flow, diffusion and gas exchange (13); Respiration 3 regulation of breathing (18); Respiration 4 obstructive and restrictive disease (19).
- Weighted to what the professor said about the paper: 70% MCQ and 30% short essay, so every section carries short-answer flashcards (Compare / Give reason / Short note) for the essay half, and Renal 4 exists on its own because he named the three diuretic classes and the Na, glucose and Cl transporters as the things to know. Questions that only test a memorised number or a graph were left out where the point could be asked as a mechanism instead.
- Every question keeps its source (`Bank Q<n>` for the shared question files, `Ch. <n>` for the lecture-written ones) and every answer carries an explanation.
- The answer keys printed in the question files were checked question by question; the handful that were wrong (for example the renal pelvis as the site of urine formation, secretin as an enzyme stimulus, the renal threshold item) were corrected here.

Plain HTML, CSS and JavaScript with no build step and no dependencies.

Files: `index.html`, `style.css`, `app.js`.

## Study plan

`#/plan` (the "Study plan" button on the home screen) is a day-by-day plan worked back from the six exam dates.

- PC306 is a four-day catch-up, written on 20 Dec for the 24 Dec paper: 20 Dec pyridine (9 questions), 21 Dec picolines/N-oxide then five-membered (42), 22 Dec quinoline/isoquinoline/diazines plus the across-lectures and Guareschi sets (36), 23 Dec review only (mistakes exam, the 18 spectroscopy questions, the two nomenclature decks), 24 Dec the paper. Every block links to the set it names, and each day carries its own hours.
- The other five subjects show their exam date and a marked block. PC305's says the bank is live and links to it; how its three days split is not decided yet.
- The plan page is in Arabic, right to left, with the lecture and section names in English. The rest of the site stays English.
- Each block shows how many of its questions are answered, from the same saved progress as the bank.
