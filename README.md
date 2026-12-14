# Protoware landing page

Independent, responsive, buildless landing page. HTML, CSS and JavaScript; no Emergent dependency, tracking or required backend. Includes an original SVG circuit-board illustration, responsive navigation, short services and a project inquiry composer.

## Run locally

From this folder:

```sh
python3 -m http.server 8080 --directory dist
```

Open http://localhost:8080. You can also open `dist/index.html` directly. Typography uses optional Google Fonts with system fallbacks.

## Contact setup

Set the real recipient email and optional phone in `dist/config.js`. With an email configured, the form opens the visitor's email application with a draft. Sending must be completed there. Without an email, the form downloads a project brief locally and clearly states that no inquiry was sent. No form data is stored or transmitted by this website itself.

Automatic lead delivery requires a form service or backend, which is not configured. Supply the real contact details before launching lead collection. Business wording reflects the hardware, firmware and IoT direction of the prior prototype; confirm it reflects the actual offering.

## Deployment

Deploy the contents of `dist/` to any static host. For GitHub Pages choose a static deployment workflow that uploads `dist/`. No install or build command is needed.

`.openai/hosting.json` identifies the private Sites deployment and is not required by other hosts.

## Brand assets

`dist/assets/` contains recreated SVG isotopes and wordmarks for Protoware DO: transparent for dark backgrounds, navy background, white monochrome, and navy/blue for light backgrounds. These are new interpretations of the earlier geometric P with an integrated forward arrow, not recovered originals. The header uses the white/blue isotope, the footer uses monochrome white, and the favicon uses the navy background version. Isotopes are entirely vector paths. Wordmarks use system Arial/Helvetica; convert text to outlines in a vector editor for print production if required.
