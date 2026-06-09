# Diagrams

Store SVG diagrams here. SVGs are resolution-independent and ideal for technical diagrams.

## Creating diagrams
- Inkscape (free): https://inkscape.org
- Diagrams.net: https://app.diagrams.net
- Export as SVG

## Embedding options
1. Inline in HTML (best for small diagrams, allows CSS styling):
   Paste SVG code directly into the `.diagram-wrap` div.

2. As an image (simplest):
   `<img src="../assets/diagrams/your-diagram.svg" alt="Description">`

3. As an object (allows interaction):
   `<object data="../assets/diagrams/your-diagram.svg" type="image/svg+xml"></object>`
