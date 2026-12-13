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
