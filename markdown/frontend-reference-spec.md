# Frontend Design Specification: Minimalist Techwear E-commerce

This document serves as a comprehensive reference for AI coding assistants to build a minimalist, high-end e-commerce interface, inspired by the provided technical/techwear aesthetic.

---

## 1. Design System & Art Direction
**Concept:** Clean, functional, and minimalist. High readability with a focus on product imagery.
**Vibe:** Professional, editorial-style layout with strong emphasis on negative space and typography.

### 🎨 Color Palette (Brand Palette)
- **Primary (Jet Black):** `#0B0B0B` (Text, Borders, Primary UI elements)
- **Secondary (White Smoke):** `#F5F5F5` (Background, Card backgrounds)
- **Additional (Granite Gray):** `#6B6762` (Secondary text, inactive elements)
- **Additional (Ash Gray):** `#BCBAB4` (Dividers, subtle UI elements)
- **Highlight/Neutral (Light Gray):** `#D9D9D9` (Input fields, placeholder borders)

### 🔤 Typography
- **Headings:** Bold, uppercase, sans-serif font (e.g., `Inter`, `Helvetica Neue` or `Archivo Black`).
- **Body:** Clean, legible sans-serif font (e.g., `Inter`, `Roboto`, or `Lato`) with moderate tracking.

---

## 2. Layout & UI Components (Reference Image 2 - Product Detail Page)

### 2.1 Overall Structure
- **Container:** Wide container with significant side padding to maintain the editorial feel.
- **Header:** Simple horizontal navigation bar aligned to the top. Logo on the far left, menu items spaced across, and icons (Search, Cart) on the far right.

### 2.2 Hero Section (Product Detail)
- **Split Layout:**
  - **Left Column:** Large product image. Clear, centered, and high-quality.
  - **Right Column:** Product information.
    - **Title:** Large heading (e.g., "ALGOT").
    - **Description:** Concise paragraph (maximum 3-4 lines).
    - **Product Variants:** Color swatches (circles or small squares).
    - **Price:** Prominent, clearly displayed.
    - **CTA Button:** Solid black (`#0B0B0B`) button with white text.
- **Navigation:** Small "01/04" indicator below the product image.

### 2.3 Detailed Information Sections (Grid Layout)
- **Layout:** Below the hero, use a multi-column grid to display:
  - **Measurement:** (Width/Height/Depth details).
  - **Material:** Concise text description.
  - **Specifications:** A clear paragraph explaining product features.
- **Borders:** Thin, subtle `#BCBAB4` lines dividing these content sections.

### 2.4 More Products (Product Grid)
- **Grid:** Three columns showing product images, titles, and prices below each image.
- **Styling:** Minimalist product cards without harsh borders around the product image itself.

### 2.5 Newsletter Footer
- **Layout:** Centered section at the bottom.
- **Input:** Single-line input field with a subtle bottom border.

---

## 3. Responsive Constraints
- **Desktop:** Detailed editorial grid (as described above).
- **Tablet/Mobile:**
  - Convert split hero into vertical stack (Image on top, Details on bottom).
  - Product grid moves from 3 columns to 1 column.
  - Navigation converts to a mobile menu (hamburger menu).

---

## 4. Development Prompt for AI
"Build a responsive frontend web page using HTML and Tailwind CSS.
- Adhere strictly to the provided color palette.
- Use a minimalist, editorial design language.
- Implement a split-screen hero layout for product details, transitioning to stacked layout on mobile.
- Use Tailwind classes for a clean, grid-based layout with thin borders for section separation.
- Ensure the typography is bold for headings and clean/readable for body text."