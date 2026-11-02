# ThaiYo Craft Sato — Web Theme

## Theme direction

**Premium Thai craft drink** — warm, natural, calm, and refined. The design should feel connected to Thai rice fields and traditional craft while presenting the product as a modern premium beverage.

Reference: [info/1st_page.png](./info/1st_page.png)

## Visual language

- Use warm ivory backgrounds rather than pure white.
- Use rice-gold accents for rice, wheat, separators, icons, and highlights.
- Use near-black for the primary THAIYO wordmark and key headings.
- Use muted brown-gold for the handwritten campaign accent.
- Use natural imagery: rice fields, sticky rice, rice grains, wood, linen, and soft sunlight.
- Keep layouts spacious, editorial, and product-focused.
- Use rounded corners sparingly; the overall style should remain premium and restrained.

## Modern Luxury style

Modern Luxury should come from precision, restraint, and material quality rather than excessive decoration. The interface should feel like a premium spirits editorial site: quiet at first glance, then rich in detail as the visitor explores.

### Style principles

- **Editorial hierarchy:** large confident headlines, short supporting copy, and clear product facts.
- **Quiet confidence:** use fewer elements with stronger spacing and alignment.
- **Material contrast:** pair soft ivory backgrounds with dark ink typography, brushed gold rules, and tactile photography.
- **Controlled asymmetry:** use balanced split layouts and intentional offsets instead of rigid centered blocks everywhere.
- **Premium motion:** use slow fades, subtle image scale, and understated hover states; never use noisy or playful animation.
- **Thai authenticity:** use rice, craft, and local visual references as real materials and context—not as decorative clichés.

### Layout system

- Use a 12-column desktop grid with generous outer margins.
- Keep primary content within a max-width of approximately `72rem`.
- Use large vertical spacing between sections: `clamp(5rem, 12vw, 11rem)`.
- Let the hero image extend to the viewport edge while keeping text aligned to the content grid.
- Use one dominant focal point per section: wordmark, product, story, or call to action.
- On mobile, switch split layouts to a single column and keep the product image before long copy.

### Typography system

- Use a clean geometric sans-serif for the wordmark and display headings.
- Use a highly readable Thai sans-serif for body copy, forms, and legal text.
- Use the script face only for one short campaign phrase or accent per major section.
- Use uppercase tracking for small English labels such as `THAI CRAFT DRINK`.
- Keep headings short; luxury is communicated through composition and whitespace, not oversized paragraphs.

### Component styling

- **Buttons:** compact, high-contrast, slightly squared or softly rounded; use a thin gold border for secondary actions.
- **Cards:** ivory or translucent warm panels with a 1px low-contrast border and soft shadow; avoid heavy glassmorphism.
- **Forms:** spacious fields with clear labels, thin borders, and a gold focus ring.
- **Navigation:** minimal, transparent over the hero when contrast allows; use an ivory background after scroll.
- **Dividers:** 1px rice-gold rules or very small decorative marks.
- **Icons:** thin-line icons inspired by rice grains, leaves, or craft tools; avoid generic emoji-style icons.

### Surface and contrast tokens

```css
:root {
  --color-gold-deep: #91621e;
  --color-border: rgb(117 85 47 / 24%);
  --color-overlay: rgb(248 240 230 / 78%);
  --color-error: #7c3028;

  --shadow-luxury: 0 2rem 6rem rgb(57 37 15 / 16%);
  --transition-premium: 500ms cubic-bezier(0.22, 1, 0.36, 1);
}
```

### Motion direction

- Use `opacity` and `transform` for performant transitions.
- Reveal content in small groups with a short stagger, not one element at a time.
- Use a restrained product hover scale between `1.01` and `1.03`.
- Keep transitions between `300ms` and `700ms` for a calm, premium rhythm.
- Disable non-essential transforms and stagger effects under `prefers-reduced-motion: reduce`.

## Design tokens

```css
:root {
  --color-ivory: #f8f0e6;
  --color-ivory-deep: #efe1cf;
  --color-rice-gold: #b7832f;
  --color-rice-light: #d7b678;
  --color-earth: #75552f;
  --color-ink: #171514;
  --color-charcoal: #3f3a35;
  --color-white: #fffaf4;

  --font-display: "Montserrat", "Noto Sans Thai", sans-serif;
  --font-body: "Noto Sans Thai", system-ui, sans-serif;
  --font-script: "Allura", "Noto Sans Thai", cursive;

  --space-section: clamp(4rem, 10vw, 9rem);
  --radius-card: 1rem;
  --shadow-soft: 0 1.5rem 4rem rgb(78 52 20 / 12%);
}
```

The final font licenses and font files must be confirmed before production. Thai text must remain readable; the script font is reserved for short decorative phrases only.

## Landing page composition

### Hero / age gate

- Full-viewport or near-full-viewport hero section.
- Background: soft rice-field or product image with a warm ivory overlay.
- Left or centered content block with the THAIYO wordmark.
- Small rice-grain/leaf mark above or beside the wordmark.
- Handwritten campaign line in rice-gold.
- Fine horizontal gold divider.
- Small uppercase descriptor: `THAI CRAFT DRINK`.
- Age-gate card or modal placed over the hero without hiding the product identity.
- Disclaimer link in a quiet, high-contrast footer position.

### Age-gate styling

- Use an ivory panel with a subtle warm shadow.
- Use black labels and rice-gold focus states.
- Use clear bilingual labels: English/Gregorian year and Thai/Buddhist year.
- Primary action: rice-gold background with ivory text.
- Error state: accessible dark red/brown text with an icon or text explanation; do not rely on color alone.

## Phase 2 product page composition

- Hero product image with the can or bottle as the visual anchor.
- Split layout: brand story on one side, product image or product facts on the other.
- Use rice-gold rules and small uppercase labels to create an editorial rhythm.
- Use ivory, linen, wood, and muted earth tones for supporting sections.
- Keep product facts concise and easy to scan.
- Use restrained reveal motion; respect `prefers-reduced-motion`.

## Image treatment

- Prefer natural daylight and warm highlights.
- Preserve visible rice grains and Thai agricultural context.
- Avoid excessive saturation, neon colors, busy patterns, or generic tropical imagery.
- Use a soft ivory gradient when text overlays a photo.
- Use `object-position` to preserve the product and rice detail on mobile crops.
- Optimize all production images with Next.js Image and provide meaningful alt text.

## Interaction and accessibility

- Maintain readable contrast between ivory backgrounds and charcoal text.
- Provide visible keyboard focus using a rice-gold outline with sufficient contrast.
- Keep the age gate understandable in both Thai and English.
- Use semantic headings and landmarks.
- Ensure touch targets are at least 44px.
- Disable or reduce non-essential animation for users who prefer reduced motion.

## Do and do not

### Do

- Make the product the hero.
- Use Thai craft and rice as authentic visual cues.
- Leave generous whitespace around the wordmark and product.
- Keep the palette warm, natural, and consistent.

### Do not

- Use loud party aesthetics or aggressive alcohol messaging.
- Add unapproved claims about health, quality, origin, or benefits.
- Use decorative script for paragraphs or form labels.
- Let background imagery reduce the readability of the age gate or Disclaimer link.

## Theme acceptance criteria

- [ ] The rendered page clearly matches the reference mood and palette.
- [ ] The THAIYO wordmark is the strongest typographic element.
- [ ] The product and rice-field imagery remain visible without reducing readability.
- [ ] Thai and English content use compatible, readable fonts.
- [ ] Age-gate controls, errors, and focus states are accessible.
- [ ] The theme works on mobile, tablet, and desktop layouts.
- [ ] No unapproved product or alcohol-related claims are introduced by the design.

