# The study site: all six subjects on one page

A static practice site for the PC306 Organic Chemistry III revision booklet, built to take the other five subjects as their material arrives.

## Subjects

The home screen lists the six subjects in exam order, with the exam date on each card:

| Code | Subject | Exam | Status |
| --- | --- | --- | --- |
| PC306 | Organic Chemistry III | 24 Dec | live, 105 questions |
| MD305 | Physiology | 29 Dec | waiting for lecture files |
| PG303 | Pharmacognosy II | 4 Jan | waiting for lecture files |
| PT303 | Pharmaceutics I | 10 Jan | waiting for lecture files |
| PC305 | Analytical Chemistry III | 14 Jan | waiting for lecture files |
| UR304 | Entrepreneurship | 17 Jan | waiting for lecture files |

## Inside PC306

- 105 multiple-choice questions grouped by lecture in course order: Spectroscopy (IR), 1H-NMR, 13C NMR, six-membered heterocycles (two lectures), mass spectrometry, five-membered heterocycles, quinoline/isoquinoline/diazines, plus a small "across lectures" set and one Guareschi item that no lecture file covers.
- A Global exam button that runs all 105 questions in one shuffled pass.
- Every question shows the booklet page it came from, and the 6 answers that were worked out rather than printed say so.
- Answering moves straight on to the next question, with instant right/wrong and the booklet's own explanation. Question map, score line, shuffle, restart per section, restart all, keyboard answers 1-4.
- Progress saves in the browser (localStorage), per device. No account, no tracking, no network requests.

Plain HTML, CSS and JavaScript with no build step and no dependencies.

Files: `index.html`, `style.css`, `app.js`.

## Study plan

`#/plan` (the "Study plan" button on the home screen) is a day-by-day plan worked back from the six exam dates.

- PC306 is built from what the bank actually has: Dec 15-16 the first four sets (IR, 1H-NMR, 13C NMR, pyridine), Dec 17-20 the other six, Dec 21 the global exam, Dec 22 the misses by lecture, Dec 23 buffer, Dec 24 the paper. Every block links to the set it names.
- The other five subjects show their exam date and a marked placeholder block until their lecture files arrive.
- Hours a day is a starting point the user can change (saved in localStorage, `plan.hours.v1`); it is not presented as his schedule.
- Each block shows how many of its questions are answered, from the same saved progress as the bank.
