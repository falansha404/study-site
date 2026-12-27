# The study site: all six subjects on one page

A static practice site for the exam question banks, built to take the remaining subjects as their material arrives.

## Subjects

The home screen lists the six subjects in exam order, with the exam date on each card:

| Code | Subject | Exam | Status |
| --- | --- | --- | --- |
| PC306 | Organic Chemistry III | 24 Dec | live, 158 questions |
| MD305 | Physiology | 29 Dec | live, 463 questions and 673 flashcards |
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

- 463 multiple-choice questions and 673 flashcards over twenty-two sections, built on 27 Dec from the three shared question files (Final Questions, Batroo5a and the per-chapter bank), from the ten lecture decks for the course, and from Dr Shebl's short-essay file and complete-questions file.
- Sections in course order: Introduction (20); Endocrine 1 pituitary and growth (38); Endocrine 2 thyroid, adrenal, pancreas, calcium and gonads (51); Nervous system 1 glia and autonomic organisation (17); Nervous system 2 sympathetic and parasympathetic effects (20); Nerve physiology (22); Blood 1 plasma, red cells and haemoglobin (23); Blood 2 white cells, groups, clotting and anaemia (20); Cardiovascular 1 heart and electrical activity (16); Cardiovascular 2 output, vessels and blood pressure (14); Musculoskeletal (12); GIT 1-3 (18, 25, 24); Renal 1-4 (19, 25, 19, 8); Respiration 1-4 (22, 13, 18, 19).
- Every section carries two card sets. Essay cards are the 173 short-essay questions from the essay file with their model answers, in the professor's own wording, and they are the 30% of the paper. Complete cards are the 500 fill-in-the-blank items from the complete-questions file, with their answers, for fast recall. Essay cards come first in every section.
- The renal Exam focus section covers the three diuretic classes and the Na, glucose and Cl transporters, which he named, and the essay file asks about them by name too. Questions that only test a memorised value were left out where the point could be asked as a mechanism.
- Every question keeps its source (`Bank Q<n>` for the shared question files, `Ch. <n>` or `Lec <n>` for the lecture-written ones) and every answer carries an explanation.
- The answer keys printed in the question files were checked question by question; the ones that were wrong were corrected here, for example the renal pelvis as the site of urine formation, secretin as an enzyme stimulus, the renal threshold item, the FEV1/FVC items, and the second respiratory bank, whose key is offset by one bank.
- The site also fixed three things found while building this: keyboard answers now follow the shuffled option order, questions with two or five options render properly (the PC305 true/false items were showing blank buttons), and the section strip scrolls the active section into view.

Plain HTML, CSS and JavaScript with no build step and no dependencies.

Files: `index.html`, `style.css`, `app.js`.

## Study plan

`#/plan` (the "Study plan" button on the home screen) is a day-by-day plan worked back from the six exam dates.

- PC306 is a four-day catch-up, written on 20 Dec for the 24 Dec paper: 20 Dec pyridine (9 questions), 21 Dec picolines/N-oxide then five-membered (42), 22 Dec quinoline/isoquinoline/diazines plus the across-lectures and Guareschi sets (36), 23 Dec review only (mistakes exam, the 18 spectroscopy questions, the two nomenclature decks), 24 Dec the paper. Every block links to the set it names, and each day carries its own hours.
- The other five subjects show their exam date and a marked block. PC305's says the bank is live and links to it; how its three days split is not decided yet.
- The plan page is in Arabic, right to left, with the lecture and section names in English. The rest of the site stays English.
- Each block shows how many of its questions are answered, from the same saved progress as the bank.
