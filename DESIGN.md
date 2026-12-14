# DESIGN.md — FincountGlobal

## Visual World
- **Concept:** Warm Editorial Authority (60-30-10) — Cream White canvas, Charcoal Black executive typography, and Golden Yellow focal CTAs.
- **60-30-10 Color System:**
  - **60% Base — Cream White (`#FFF8E6`) & Crisp Card White (`#FFFFFF`):** Daylight paper ground and elevated cards with `#1C1C1C/12` hairlines.
  - **30% Authority — Charcoal Black (`#1C1C1C`):** Headlines, body text (`16.3:1` contrast on Cream), `Why Outsource` band, `Calculator Output`, and `Footer`.
  - **10% Focal Accent — Golden Yellow (`#F5B700`):** Primary CTAs (`bg-[#F5B700] text-[#1C1C1C]`, `10.0:1` WCAG AAA), active badges on `#1C1C1C` (`text-[#F5B700]`), scroll progress bar, and step markers.
- **Architecture:** Clean Next.js App Router multi-page site (`/`, `/services`, `/services/[slug]`, `/pricing`, `/software`, `/about`, `/contact`) with Navbar `Services ▾` mega-dropdown.
