# Frontend Design Specification: Luxury Streetwear Web UI

## 1. Design System & Art Direction
**Concept:** Luxury Elegance meets Brutalist Streetwear. 
**Vibe:** A raw and edgy streetwear aesthetic combined with luxury minimalism. It utilizes a clear Grid-based layout with explicit borders dividing the space and makes effective use of White Space.

### Color Palette (Luxe Theme)
Strictly use these colors for the primary design elements (excluding actual photographs):
- **Primary Background:** `#F0E9E3` (Background Cream)
- **Secondary Background / Section blocks:** `#D0C8BD` (Warm Muted Taupe)
- **Soft Neutral / Dividers:** `#D9D9D9` (Soft Gray)
- **Neutral Accent / Subtext:** `#AD9D8D` (Warm Muted Taupe - lighter)
- **Brand Accent / Call to Action / Highlight:** `#72393F` (Accent Burgundy)
- **Text / Borders / Dark Elements:** `#332E2B` (Primary Dark)

### Typography
- **Headings (H1, H2, H3):** Use Wide/Extended Sans-serif fonts (e.g., `Monument Extended`, `Syncopate`, `Clash Display`, or a bold weight of `Helvetica Neue`). Emphasize UPPERCASE letters for an aggressive, bold look.
- **Body & Subtitle:** Use elegant Serif fonts (e.g., `Playfair Display`, `Cinzel`) or clean Sans-serif fonts (e.g., `Inter`, `Jost`), mixing them to reflect a refined style.

---

## 2. Layout & UI Components

### 2.1 General Styling Rules
- **Borders:** Use sharp, high-contrast borders `border: 1px solid #332E2B` to separate sections, frame images, and establish the Grid layout.
- **Shadows:** Avoid soft drop shadows. Stick to Flat Design or use solid Brutalist shadows if necessary.
- **Spacing:** Emphasize an airy, spacious feel with generous Padding and Margins.

### 2.2 Key Sections
1. **Header / Navigation Bar:**
   - Minimal layout: Logo placed in the center or far left, using `#332E2B` for the text color.
   - Navigation menus should be simple, small text links, neatly aligned.

2. **Hero / Lookbook Section:**
   - Oversized heading text, such as **"COLLECTION"**, spanning the full width.
   - Poster/Editorial layout style: A large central model image enclosed in a rectangular frame, flanked by smaller detail shots. Structure this using a Grid layout separated by `#332E2B` borders.
   - Include small typographical details or gimmicks at the corners, like "DROP SOON", "2026", or a mock barcode.

3. **E-commerce / Product Listing:**
   - Section backgrounds should be `#F0E9E3` or `#D0C8BD`.
   - **Product Card:** Transparent (or white) background product images placed in the center. Do not box the product itself in a border, keep the minimal product name/details below it.
   - **Thumbnail Selector:** Below the main product image, align small thumbnail images horizontally for variant selection (Carousel / Variant Selector).
   - Category labels (e.g., "New Arrivals", "Accessory") should be centered and use a Serif font to evoke a luxurious feel.

---

## 3. Responsive Constraints

- **Mobile ( `< 768px` ):**
  - Display as a 1-Column layout (Single Column Grid).
  - Images scale to `width: 100%`.
  - Retain the distinct borders but stack the framed elements vertically.
  - Convert Product Thumbnails into a Horizontal Scroll (swipeable).

- **Tablet ( `768px - 1024px` ):**
  - Display product listing pages in a 2-Column layout.

- **Desktop ( `> 1024px` ):**
  - Display complex Grid layouts (e.g., a large image spanning 2 rows on the left, and 2 smaller stacked images on the right).
  - **Hover Effects:** When hovering over images or buttons, invert the colors (e.g., background shifts to `#72393F` or text changes to `#F0E9E3`).

---

## 4. Development Instructions
- Build a responsive frontend web page using HTML and Tailwind CSS based on this Markdown specification.
- Use the exact HEX codes provided in the Color Palette section.
- Implement a Brutalist yet elegant layout with explicit dark borders (`border-[#332E2B]`) creating a rigid grid structure, similar to a fashion magazine editorial.
- The hero section should feature oversized, bold, uppercase typography.
- Create a product showcase section with a main large image and small clickable thumbnail variants below it.
- Ensure the layout degrades gracefully to a single-column stacked view on mobile devices while retaining the distinct borders and typography.