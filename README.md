# Justin Thomas | Infrastructure Engineering Portfolio

A static portfolio covering Windows infrastructure, virtualization, deployment engineering and troubleshooting. It includes a sanitized Hyper-V and Active Directory case study, two read-only PowerShell checks, a change runbook, and explicitly labeled VMware hosted-lab practice.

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
