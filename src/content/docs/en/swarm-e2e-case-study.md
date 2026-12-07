---
title: "Swarm E2E Case Study"
description: "Automated End-to-End browser capture testing across 5 different viewer implementations."
---

PageAutoFlow includes an automated E2E test suite (`scripts/run_e2e.py`, `tests/e2e/runner.py`, `tests/e2e/targets.json`) covering 5 distinct free, login-free e-book and document viewers.

- **Result**: `5 / 5 PASS` across `15` pages in `346.92s`.
- **CLI Entry**: Run `run.bat etest` or `run.ps1 etest` to execute the suite and generate `report.md` / `report.json`.
