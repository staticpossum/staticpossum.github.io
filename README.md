# Justin Thomas | Infrastructure Engineering Portfolio

I document how I manage Windows infrastructure and how I tested automation in a five-VM Hyper-V lab. The case studies cover Salt drift repair, a Windmill approval and timeout, and my use of Codex to develop and check infrastructure code. I describe vendor-provided VMware training separately from my production experience.

The site uses HTML, CSS and local JavaScript. Core content is readable without JavaScript. It needs no backend service, login or external assets.

## Local preview

Open `index.html` in a browser. To test over HTTP, run from this directory with Python 3 installed:

```text
python -m http.server 8000 --bind 127.0.0.1
```

Then open `http://localhost:8000`. Stop the preview with **Ctrl+C**.

## Project structure

- `index.html` holds the case studies and architecture diagrams.
- `assets/` contains the layout and verified-entry renderer.
- `examples/` contains engineering samples with lab identifiers removed.

The site uses relative links and includes `.nojekyll` for direct GitHub Pages hosting.
