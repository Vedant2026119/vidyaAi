cat << 'EOF' > README.md
# 🎓 University Wallah (VidyaAI) — RGPV PYQ Revision Planner

An interactive, single-page academic companion built for **RGPV B.Tech students** to streamline semester exam preparation through unit-wise PYQ weightage analytics, step-by-step derivations, and AI-powered mock tests.

🔗 **Live Demo:** [https://vedant2026119.github.io/vidyaAi/](https://vedant2026119.github.io/vidyaAi/)

---

## ✨ Key Features

- **Branch & Semester Personalization:** Supports 1st Year (Physics & Chemistry groups) along with 2nd–4th Year schemes across **CSE-AIML, CSE, IT, AIDS, ECE, ME, CE, and EE**.
- **Unit-Wise PYQ Weightage Analytics:** Breaks down every subject into 5 units with priority tags (`High` / `Medium`), exam frequency counts, and direct access to past RGPV questions.
- **Sahayak AI Answer Evaluator & Generator:** Generates structured 7-mark RGPV textbook solutions with clean mathematical formatting, governing formulas, diagrams, and follow-up doubt resolution via **Puter.js**.
- **AI Subject-Wise Test & Mock Paper Builder:** Creates customizable unit-wise or full 70-mark RGPV mock papers with instant scoring and step-by-step AI explanations.
- **Personal Study Planner & Progress Tracker:** Track completed syllabus topics, manage daily revision tasks, and switch seamlessly between Light and Dark themes.

---

## 🛠️ Tech Stack

- **Frontend:** HTML5, React 18 (UMD + Babel Standalone), Tailwind CSS
- **AI Integration:** Puter.js (`claude-haiku-4-5`) for serverless browser-based AI evaluation & test generation
- **Math & Diagrams:** Custom inline/block LaTeX parser and SVG vector diagrams

---

## 🚀 Run Locally

No build step or Node.js installation required:

```bash
git clone [https://github.com/Vedant2026119/vidyaAi.git](https://github.com/Vedant2026119/vidyaAi.git)
cd vidyaAi
# Open index.html directly in any modern browser
