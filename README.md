# AiMarkVent — Applied Ideas Aligned

Modular web application for **AiMarkVent**, an AI-enabled, single-window digital ecosystem for event management and regulatory compliance.

## Project Structure (`main_UI`)
```text
AI-markvent/
├── index.html          # Semantic markup & SVG icon sprite
├── css/
│   └── styles.css      # Design system, responsive layout & animations
├── js/
│   ├── translations.js # English / Telugu (TE) dictionary
│   ├── app.js          # Routing, hero carousel, video sync, estimator, budget donut, roadmap, dossier modal & Ctrl+K palette
│   ├── explainer.js    # 4-chapter 2D animated explainer video reel (1280×720 Canvas + .webm export)
│   └── voice.js        # Bilingual EN/TE Voice Assistant
└── README.md
```

## Preview Locally
Run a local server from the repo root:

```bash
python -m http.server 8765
```
Then visit `http://127.0.0.1:8765/`.
