# Algorithms Study Guide

An interactive website that teaches a university Algorithms course week by week (weeks 1–10 so far). You watch each algorithm run line by line, then solve exercises that check your answer by computing it.

**[Open the live site](https://saar-hurvitz.github.io/Algorithms-Web-By-Saar-Hurvitz/)** · [Midterm guide](https://saar-hurvitz.github.io/Algorithms-Web-By-Saar-Hurvitz/midterm/) · [Past exams (Hebrew)](https://saar-hurvitz.github.io/Algorithms-Web-By-Saar-Hurvitz/past-exams/)

![Dijkstra's algorithm running step by step, with the current line of pseudo-code, the graph, the priority queue and the distance table all in sync](assets/readme/dijkstra.gif)

## About me

I'm **Saar Hurvitz**, a Computer Science student at Reichman University and a gameplay programmer (Unity, Godot, C#). I built this site for the Algorithms course I'm taking.

**I'm open to student and internship roles:** [portfolio](https://crust-push-90648446.figma.site/#work) · [GitHub](https://github.com/Saar-Hurvitz)

## What it does

- **43 step-by-step animations**, from BFS and DFS to Dijkstra, Floyd-Warshall, Huffman, Kruskal and Prim. Play, pause, scrub or step backward, with a plain sentence explaining each step.
- **Interactive exercises** where you run the algorithm yourself and every move gets feedback.
- **Five past midterms**, each solution hidden until you answer or ask for it, then shown with a visualization.
- **130 linked terms**: hover over one to see its definition, click to jump to where it was taught.
- **Search, dark mode, keyboard controls and reduced-motion support.**

![Huffman coding in dark mode, building the code tree](assets/readme/huffman-dark.png)

## Engineering highlights

**Plain JavaScript, no framework and no build step.** The graphs, animation player, exercises and search are all written for this project. The only library is KaTeX, for math.

**Algorithms are separate from the interface.** Each one runs to completion and records a snapshot per step, without touching the page. Stepping backward is therefore exact, with no undo logic, and the same code can be tested in Node.

**Answers are computed, never typed in.** Exercises work out the right answer from the graph itself. A suite of 878 checks compares the results with the course material, and where useful with brute force or hundreds of random graphs.

## How it was built

I built this with Claude Code as a coding partner. The process is part of the repo: [project rules](CLAUDE.md), [repeatable workflows](.claude/skills) for adding a week or an exam, and a [review procedure](docs/CONTENT_REVIEW.md) that checks new content against the original slides.

## Run it

Open `index.html` in a browser; there is nothing to install. To run the checks (requires Node.js):

```bash
node tools/check-answers.js
```

## Where to look in the code

| Path | What's there |
|---|---|
| [`js/algorithms/`](js/algorithms) | The algorithms, each producing its animation steps |
| [`js/player.js`](js/player.js), [`js/algo-view.js`](js/algo-view.js) | Animation playback and drawing |
| [`js/graph-logic.js`](js/graph-logic.js) | The graph computations behind the exercises |
| [`js/exercises.js`](js/exercises.js) | The interactive exercises |
| [`js/weeks/`](js/weeks) | Course content, weeks 1–10 |
| [`tools/checks/`](tools/checks) | The answer checks |

Lecture slides and exam pages are course material and belong to their authors.
