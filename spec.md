# Specification

## Summary
**Goal:** Build Mindspark, a single-player brain training 2D game with math challenges, brain teasers, level progression, and a vibrant neon visual theme.

**Planned changes:**
- Backend Motoko actor storing player state (current level starting at 1, total points starting at 0) with endpoints to get state, submit an answer, and advance to the next level
- Math question generator on the backend producing random arithmetic (add, subtract, multiply, divide) with difficulty scaling across at least 10 levels; division always yields whole-number answers
- Brain teaser / logic question bank with at least 30 questions distributed across levels, each with a correct answer and optional multiple-choice options; answer validation returns correctness and the correct answer on failure
- Home screen showing current level and total points
- Question screen with question text, input or option selector, countdown timer, and submit button
- Answer feedback banner showing "Correct!" or "Wrong – the answer was X" with points earned
- Level Map screen showing all 10+ levels as nodes, locked vs. unlocked states, and a celebration animation when a new level unlocks
- Live points counter and progress bar toward the next level threshold; "Level Up!" modal when threshold is reached with option to proceed
- Bold neon-on-dark visual theme (electric yellow, hot pink, cyan on deep navy/black), rounded typography, bouncing button animations, glowing score counter, and particle/confetti burst on correct answers

**User-visible outcome:** Players can launch Mindspark, answer math and brain teaser questions, earn points, watch their progress bar fill, unlock new levels with a celebratory modal, and navigate a level map — all within a visually energetic neon game interface.
