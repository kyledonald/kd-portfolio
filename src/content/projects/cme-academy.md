---
title: CME Academy
summary: A keyboard-driven quiz game that looks like a retro vim terminal, built to help me and my colleagues get to grips with CME and financial markets.
year: 2026
repoNote: local only, played in the office
cover: ../../assets/projects/cme-academy.png
coverAlt: The CME Academy home screen, with an ASCII globe and an orange CME ACADEMY banner above a vim-style menu offering Quiz and Deep Dive.
tags: [personal, game, finance, javascript]
---

CME Academy is a browser app dressed up as a retro vim terminal, statusline and `:` commands included. Everything's driven from the keyboard.

Quiz mode is a levelled multiple-choice campaign about CME Group and financial markets. It starts at "what does CME stand for" and works its way up to Globex matching algorithms and MDP 3.0 market data. You earn XP, fill a progress bar and level up through rank titles, and every 10 questions there's a summary with a chance to go back over the ones you got wrong.

Deep Dive is inspired by krillion.io. You type answers to open prompts like "name a CME commodity", and the more niche your answer (as long as it's still right), the more points you get and the deeper it takes you into follow-up prompts. There's a daily dive that resets every day, so colleagues can compare scores.

It's a plain static frontend with no backend and no frameworks. The questions are predetermined and mostly sourced from CME's public client wiki. It's strictly a local thing for me and my colleagues to play in the office, so there's no public repo.

## Why I built it

Coming into a company as big as CME as a junior engineer was intimidating, mostly because of how much financial knowledge there is to pick up. I came from a computing background, so I wanted a proper grasp of the finance side too, and I figured I may as well have some fun doing it.
