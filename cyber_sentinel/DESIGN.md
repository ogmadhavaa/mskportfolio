# Design System Strategy: The Sentinel Protocol

## 1. Overview & Creative North Star
**Creative North Star: "The Tactical Command Interface"**

This design system moves away from the "generic corporate dark mode" and instead embraces the aesthetic of high-stakes information density found in cybersecurity operations centers (SOC). The goal is to present MSK’s work not just as a portfolio, but as a live, mission-critical dashboard. 

The system rejects traditional "web" tropes—like rounded corners and soft drop shadows—in favor of **Organic Brutalism**. We achieve a premium feel through intentional asymmetry, rigorous grid alignment, and a "HUD" (Heads-Up Display) layout philosophy. By using overlapping technical data and high-contrast typography, we create a sense of authoritative precision.

---

## 2. Colors & Atmospheric Depth
Our palette is rooted in the "Void"—a near-black foundation that allows our luminous accents to vibrate with intensity.

### The "No-Line" Rule
Standard 1px borders are strictly prohibited for sectioning. We define space through **Value Shifts**. To separate a content block, use a shift from `surface` (#0e0e0f) to `surface_container_low` (#131314). This creates a sophisticated, seamless transition that feels like high-end hardware rather than a website template.

### Surface Hierarchy & Nesting
Depth is built through a "stacked slate" approach. 
*   **Base Level:** `surface` (#0e0e0f) for the primary viewport.
*   **Secondary Level:** `surface_container` (#1a191b) for sidebar or navigation modules.
*   **Top-Tier Interactive:** `surface_container_highest` (#262627) for active terminal windows or elevated modals.

### The "Glass & Glow" Rule
To elevate the "Cyber Sentinel" theme, use **Glassmorphism** for floating data overlays. Use `surface_variant` (#262627) at 60% opacity with a `backdrop-filter: blur(12px)`. 

### Signature Textures
Avoid flat fills for primary actions. Use a subtle linear gradient for CTA backgrounds:
*   **Primary Action:** From `primary` (#9cff93) to `primary_container` (#00fc40) at a 135-degree angle. This simulates the phosphor glow of a legacy cathode-ray tube (CRT).

---

## 3. Typography: The Language of Data
The typography system is a binary dialogue between human-readable insight (`Inter`) and machine-executable precision (`Space Grotesk` - utilized here as our high-end technical display face).

*   **Display & Headlines (Space Grotesk):** Used for "Hard Data" and section titles. The geometric nature of Space Grotesk provides a modern, structural feel that mimics terminal headers.
*   **Body & Descriptions (Inter):** Used for case study narratives. It provides a necessary "human" break from the technical intensity, ensuring high legibility for long-form reading.
*   **The Technical Monospace (Label Scale):** While not in the primary scale, all technical metadata (IP addresses, hashes, timestamps) must use a monospace font (JetBrains Mono) at the `label-sm` size to reinforce the "Analyst" persona.

---

## 4. Elevation & Depth: Tonal Layering
In a "Cyber Sentinel" environment, shadows do not exist in the traditional sense; light is emitted by the data itself.

*   **The Layering Principle:** Replace shadows with **Outer Glows**. When a card needs to feel "active," apply a subtle `0 0 15px` glow using `primary_dim` at 20% opacity.
*   **Ambient Shadows:** If a floating element is required, use an extra-diffused shadow (`blur: 40px`) using a tinted version of the background (`#000000` at 60%) to create a "void" behind the element.
*   **The "Ghost Border" Fallback:** For input fields or required containers, use the `outline_variant` (#484849) at **15% opacity**. This creates a "suggestion" of a boundary without cluttering the visual field.
*   **Grid Underlays:** To ground the UI, use a subtle 24px CSS grid pattern in the background using `outline_variant` at 5% opacity. This reinforces the "Sentinel" dashboard theme.

---

## 5. Components

### Buttons (The "Command" Units)
*   **Primary:** Sharp edges (`0px` radius). Background: `primary` (#9cff93). Text: `on_primary` (#006413). On hover, add a high-intensity glow.
*   **Secondary:** `0px` radius. `outline` (#767576) 1px "Ghost Border." Text: `primary`.
*   **Tertiary:** All caps, `label-md` typography with a `>` prefix (e.g., `> INITIALIZE SCAN`).

### Input Fields (The "Data Entry" Modules)
*   **Styling:** No background fill. Only a bottom border using `outline_variant`.
*   **Focus State:** The bottom border transitions to `secondary` (#00bdfd) with a 2px height and a subtle secondary glow.

### Cards & Lists (The "Telemetry" Feed)
*   **Rule:** Forbid divider lines. Use `surface_container_low` for the card body and `surface_container_high` for the header area.
*   **Spacing:** Use `spacing-6` (1.3rem) to separate list items, allowing the "Void" (background color) to act as the natural separator.

### Digital Sentinel Components (Context-Specific)
*   **The Status Pulse:** A small `8px x 8px` square using `primary` with a CSS "ripple" animation to indicate "System Live" status in the header.
*   **Data Scrambler:** A hover effect on headlines that briefly cycles through random characters before settling on the text, reinforcing the decryption theme.

---

## 6. Do’s and Don'ts

### Do:
*   **Embrace Asymmetry:** Align technical data to the right while headlines are on the left to create a non-linear, sophisticated flow.
*   **Use Mono-Spacing for Numbers:** Any numerical data or timestamps should feel like they were pulled from a terminal.
*   **Maintain Sharpness:** Ensure all `roundedness` tokens remain at `0px`. This system communicates "Hard Security," not "Consumer Friendly."

### Don't:
*   **No 100% White:** Use `on_surface` (#ffffff) sparingly. For secondary text, always drop to `on_surface_variant` (#adaaab) to prevent eye strain in dark environments.
*   **Avoid Softness:** No rounded corners, no soft blue gradients, and no generic "Material" shadows.
*   **Don't Over-Glow:** If every element glows, nothing is important. Reserve glows for `primary` interactions and critical status alerts.