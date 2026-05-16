```markdown
# Design System Strategy: The Digital Architect

## 1. Overview & Creative North Star
The Creative North Star for this design system is **"The Digital Architect."** This isn't just a portfolio; it is a high-performance workspace where code meets editorial elegance. We are moving away from the "template" look by rejecting standard grid-bound containers in favor of intentional asymmetry and tonal depth.

The system bridges the gap between a developer’s terminal and a high-end design magazine. It prioritizes "Breathing Room" (generous whitespace) and "Intentional Friction" (moments of high visual interest) to ensure that technical content feels sophisticated and long-form writing feels effortless to consume.

## 2. Colors & Surface Philosophy
This system utilizes a "Dark Mode First" logic, leveraging a rich `#131313` base to allow the vibrant primary and secondary accents to feel like light emitting from a screen.

### The "No-Line" Rule
**Standard 1px solid borders are strictly prohibited for sectioning.** 
Structural boundaries must be defined solely through background color shifts. To separate the Hero from a Project Grid, transition from `surface` to `surface-container-low`. To separate a sidebar in a blog post, use `surface-container-lowest`. 

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers. We use the Material tiers to create "nested" depth:
*   **Base Layer:** `surface` (#131313)
*   **Sectional Shifts:** `surface-container-low` (#1b1b1b) for large content blocks.
*   **Interactive Components:** `surface-container-high` (#2a2a2a) for cards or input areas.
*   **The "Glass & Gradient" Rule:** Floating elements (Modals, Navigation Bars) must use `surface-variant` at 60% opacity with a `backdrop-blur` of 12px.
*   **Signature Textures:** For primary CTAs and Hero accents, use a subtle linear gradient from `primary` (#8fd6ff) to `primary_container` (#00bfff) at a 135-degree angle to provide a "liquid" feel that flat hex codes cannot achieve.

## 3. Typography
The typographic voice is split between two distinct personalities: the **Humanist** (Inter) and the **Machine** (JetBrains Mono / Space Grotesk interpretation).

*   **Display & Headlines:** We utilize **Space Grotesk** (as the display-scale evolution of the brand) for all `display-` and `headline-` tokens. This introduces a subtle "tech-brutalist" edge.
*   **Body & Titles:** **Inter** handles the heavy lifting. Its neutral, high-legibility profile ensures that long-form blog content remains the focus.
*   **The Developer Accent:** Use **JetBrains Mono** (mapped to `label-` tokens and code blocks) sparingly. It acts as a "signature" to remind the viewer of the developer-centric nature of the work.
*   **Hierarchy Note:** Maintain a high contrast ratio between `display-lg` (3.5rem) and `body-md` (0.875rem) to create an editorial, high-fashion layout feel.

## 4. Elevation & Depth
We eschew traditional shadows in favor of **Tonal Layering**.

*   **The Layering Principle:** Place a `surface-container-lowest` card on a `surface-container-low` section to create a soft, natural "recessed" look. Depth is perceived through the interaction of dark tones, not through artificial "glows."
*   **Ambient Shadows:** If a "floating" effect is mandatory (e.g., a mobile menu), use an extra-diffused shadow: `box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4)`. The shadow must never be pure black; it should feel like an atmospheric occlusion.
*   **The "Ghost Border" Fallback:** If a container requires a boundary for accessibility, use the `outline_variant` token at **15% opacity**. High-contrast, 100% opaque borders are forbidden as they "trap" the content.

## 5. Components

### Buttons
*   **Primary:** Linear gradient (`primary` to `primary_container`), `rounded-md`, `label-md` (All Caps, Tracking: 0.05em).
*   **Secondary:** Ghost style. `surface-container-highest` background on hover, with a `primary` text color.
*   **Tertiary:** Underlined `label-md` using `secondary` (#dcb8ff).

### Cards & Projects
*   **Rule:** No dividers. Use `spacing-12` (3rem) to separate cards.
*   **Interaction:** On hover, the card should shift from `surface-container-low` to `surface-container-high` with a subtle 200ms ease-in-out transition.

### Input Fields
*   **Style:** Minimalist. Use `surface-container-highest` for the background. The active state is signaled by a 2px bottom-border of `tertiary` (#00e3f1), rather than a full box stroke.

### Blog Post Layout (Long-form)
*   **The Grid:** Use a 12-column grid but offset the text to columns 3 through 9. Use columns 10-12 for "Side-notes" or "Code Snippets" using `label-sm` in JetBrains Mono.

### Tooltips
*   **Surface:** `inverse_surface` with `inverse_on_surface` text. `rounded-sm` for a sharp, technical feel.

## 6. Do's and Don'ts

### Do:
*   **Do** use `tertiary` (#00e3f1) for data visualization and syntax highlighting; it cuts through the dark backgrounds with high energy.
*   **Do** allow elements to overlap. A project image can break the container and bleed into the next section's `surface-container` to create a sense of movement.
*   **Do** use `spacing-24` (6rem) for major section breaks to emphasize the "Luxury" of space.

### Don't:
*   **Don't** use 100% white (#FFFFFF) for body text. Use `on_surface_variant` (#bcc8d1) to reduce eye strain and maintain the sophisticated dark aesthetic.
*   **Don't** use "Drop Shadows" on text. Use typography scale and weight to create hierarchy.
*   **Don't** use icons with fills. Use `outline` weight icons (1.5px stroke) to match the technical precision of the JetBrains Mono typeface.
*   **Don't** ever use a divider line to separate two list items. Use `spacing-4` (1rem) of padding instead.