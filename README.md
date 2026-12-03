# Aditya Tiwari

[View the portfolio](https://adityatiwari-git.github.io/portfolio-v2/) · [Résumé](assets/resume.pdf)

A personal portfolio for undergraduate research, training and internship applications in bioinformatics and machine learning.

## Selected work

- [GenomeZ](https://github.com/adityatiwari-git/GenomeZ) — a collaborative scientific web application.
- [Functional Sequence Characterization](https://github.com/adityatiwari-git/Functional_Sequence_Characterization) — a course project on the evidence for a possible protein function.
- [Retail sales forecasting](https://github.com/adityatiwari-git/FUTURE_ML_01) — a comparison of next-day forecasts on a chronological test set.

## Run locally

Run `python -m http.server 8000` from the repository root, then visit [localhost:8000](http://localhost:8000/). The site uses plain HTML, CSS and JavaScript and requires no build step.

## Updating the site

- Edit the biography, project descriptions, education and contact links in `index.html`. Keep the title and social preview metadata in sync.
- The header opens `assets/resume.pdf`. The contact section downloads the same file.
- The visible portrait uses `assets/portrait.webp` with framing and grayscale handled by CSS. The original photo is retained in `assets/profile.jpg`.
- The helix, ribbon and forecast illustrations are decorative. The linked repositories contain the project evidence.
- `assets/share.jpg` is the social preview. Update it when the introduction or portrait changes.
- Newsreader and DM Sans are self-hosted Latin subsets of the variable fonts from [Google Fonts](https://github.com/google/fonts). Both SIL Open Font Licenses are in `fonts/`.

## Accessibility and checks

The content, section links and résumé work without JavaScript. JavaScript enhances the small-screen menu, active link, copy button and entry animations. Motion follows the visitor’s reduced-motion preference.

When changing the layout, check keyboard access, Escape in the mobile menu, section links under the sticky header, email copying, PDF download and narrow screens down to 320 CSS pixels.

## Scheduled project maintenance

This repository has its own GitHub Actions maintenance workflow. It is **repository-local**, so it uses GitHub's built-in `GITHUB_TOKEN` instead of a personal access token or cross-repository secret.

### What the `.github/` folder is for

- `.github/workflows/daily-maintenance.yml` — runs the scheduled maintenance workflow.
- `.github/maintenance/schedule.json` — stores this repository's assigned dates and task names.
- `.github/maintenance/run_task.py` — contains the simple, predefined task logic.

The workflow runs at varied scheduled times defined in this repository's maintenance schedule and can also be started manually from the Actions tab.

Assigned October 2026 dates:
- 2026-10-06
- 2026-10-14
- 2026-10-22

> **No meaningful change = no commit and no pull request.**

The workflow does not use Claude, OpenAI, or another external AI coding service.
