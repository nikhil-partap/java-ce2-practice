# Java CE2 practice

Practice site for 25CSE0202 Programming in Java, Continuous Evaluation Test 2: collections, sorting, threads and synchronization.
Mostly coding: 29 short learning steps, 43 exam questions (ArrayList, Set, Map, Queue), and a small set of 48 MCQs.

- Plain HTML, CSS and JavaScript, no build step for the page itself.
- Your code runs on real Java through Judge0, with Wandbox as the backup. Each step has up to 6 test cases; the first one is shown.
- `tools/steps-1.js` and `tools/steps-2.js` hold the steps, `tools/steps-3.js` the exam questions. `node tools/build.js` compiles and runs every model solution on the local JDK (17 or newer),
  records the expected outputs and writes `topics/steps.js`. `node tools/build.js A1 B2` only checks those steps.
- `topics/mcq.js` holds the MCQs. Those marked `run: true` are checked against real Java output by the same tool.

Run it locally with `python -m http.server 8643` in this folder. A local copy keeps progress in the browser only.
