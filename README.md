<sub>*Hero made by [@ybouane](https://x.com/ybouane).*</sub>
<p align="center">
  <img src="https://crazygl.com/heroes/hero-text-illuminate/banner-full.png" alt="Text Illuminate" width="640">
</p>

# @crazygl/hero-text-illuminate

A spotlight follows the cursor across the heading — letters under the beam glow and brighten, the rest fall into shadow.

## Demo
[Text Illuminate](https://crazygl.com/hero/text-illuminate)

## Install

```bash
npm install @crazygl/hero-text-illuminate
```

## Usage

```tsx
import TextIlluminate from '@crazygl/hero-text-illuminate';

export default function Page() {
  return (
    <TextIlluminate
      heading="light it up"
      radius={260}
      lightColor="#ffffff"
    />
  );
}
```

## Customise

- **Content** — `heading`.
- **Spotlight** — `lightSource` (follow pointer / auto-orbit), `orbitSpeed`, `radius`, `shadowColor`, `lightColor`.
- **Typography** — `fontSize`, `headingFontFamily`, `headingFontWeight`.
- **Backdrop** — `transparentBackground`, `bgColor`.

## Best for

- Bold, single-word or short-phrase hero headlines.
- Dark, premium landing pages wanting an interactive typographic focal point.
- Portfolios and product pages where a kinetic, GPU-free flourish suits the brand.



This hero is part of [CrazyGL](https://crazygl.com), a collection of production-ready WebGL, canvas, 3D, and typography effects. Every CrazyGL hero ships with an agent-ready `SKILL.md` file that helps developers and coding agents adapt the effect into custom landing pages and interactive experiences.
