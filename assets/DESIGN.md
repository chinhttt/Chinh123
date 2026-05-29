---
name: Warm Paws Narrative
colors:
  surface: '#fff8f4'
  surface-dim: '#e1d8d2'
  surface-bright: '#fff8f4'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#fbf2eb'
  surface-container: '#f5ece5'
  surface-container-high: '#f0e7df'
  surface-container-highest: '#eae1da'
  on-surface: '#1f1b17'
  on-surface-variant: '#554337'
  inverse-surface: '#34302b'
  inverse-on-surface: '#f8efe8'
  outline: '#887365'
  outline-variant: '#dbc2b2'
  surface-tint: '#944a00'
  primary: '#944a00'
  on-primary: '#ffffff'
  primary-container: '#f28c38'
  on-primary-container: '#602e00'
  inverse-primary: '#ffb783'
  secondary: '#456805'
  on-secondary: '#ffffff'
  secondary-container: '#c5f183'
  on-secondary-container: '#4b6f0d'
  tertiary: '#615e57'
  on-tertiary: '#ffffff'
  tertiary-container: '#aaa59d'
  on-tertiary-container: '#3d3b35'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdcc5'
  primary-fixed-dim: '#ffb783'
  on-primary-fixed: '#301400'
  on-primary-fixed-variant: '#713700'
  secondary-fixed: '#c5f183'
  secondary-fixed-dim: '#aad46a'
  on-secondary-fixed: '#121f00'
  on-secondary-fixed-variant: '#334f00'
  tertiary-fixed: '#e7e2d9'
  tertiary-fixed-dim: '#cbc6bd'
  on-tertiary-fixed: '#1d1b16'
  on-tertiary-fixed-variant: '#494640'
  background: '#fff8f4'
  on-background: '#1f1b17'
  surface-variant: '#eae1da'
typography:
  display-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
  headline-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Be Vietnam Pro
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Be Vietnam Pro
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Be Vietnam Pro
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 14px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 4px
  container-padding: 20px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 24px
  gutter: 16px
---

## Brand & Style

This design system is crafted for a pet care platform that prioritizes emotional connection, reliability, and modern accessibility. The brand personality is **warm, nurturing, and energetic**, aiming to evoke a sense of companionship and safety for pet owners.

The visual style follows a **Modern Minimalism** approach with **Soft Tactile** influences. It utilizes generous whitespace to reduce cognitive load while employing organic shapes and a warm color palette to ensure the interface feels approachable rather than clinical. The goal is to create a digital environment that feels as comforting as a home, yet as efficient as a professional health resource.

## Colors

The palette is designed to balance energy with serenity. 
- **Primary (Sunset Orange):** Used for key actions, brand highlights, and active states. It represents the playfulness and energy of pets.
- **Secondary (Meadow Green):** Reserved for health-related tips, success states, and safety indicators, providing a calming "organic" feel.
- **Tertiary (Cream Shell):** The primary background color. It is softer on the eyes than pure white, enhancing the "warm" brand narrative.
- **Neutral (Charcoal Bark):** A warm-toned dark grey used for text to ensure high legibility without the harshness of pure black.

## Typography

The typography system uses **Plus Jakarta Sans** for headings to provide a friendly, modern, and slightly rounded geometric feel. For long-form reading—essential for a blog—**Be Vietnam Pro** is used for body text due to its exceptional legibility on mobile screens and contemporary aesthetic.

- **Headlines:** Use tight letter-spacing and bold weights to create a strong visual hierarchy.
- **Body:** Maintain generous line heights (1.5x) to ensure comfort during long reading sessions about pet care.
- **Labels:** Used for categories and metadata, often paired with slightly increased letter spacing for clarity at small sizes.

## Layout & Spacing

This design system utilizes a **Fluid Mobile-First Grid**. 
- **Margins:** A standard 20px side margin is used to keep content from hitting the screen edges.
- **Stacking:** Vertical spacing follows an 8px incremental scale (8, 16, 24, 32, 48) to maintain rhythmic consistency.
- **Touch Targets:** All interactive elements maintain a minimum height of 48px to accommodate natural thumb movement.
- **Content Flow:** Blog posts should utilize "Full Width" imagery with "Inset" text blocks to create a dynamic visual pace as the user scrolls.

## Elevation & Depth

To maintain a "clean and soft" aesthetic, this design system avoids heavy shadows. Instead, it uses:
- **Tonal Elevation:** Subtle shifts in background color (e.g., a slightly darker cream or pure white) to distinguish cards from the main canvas.
- **Soft Ambient Shadows:** For floating elements or primary post cards, use very diffused shadows with a hint of the primary color: `0px 10px 30px rgba(242, 140, 56, 0.08)`.
- **Soft Outlines:** Subtle 1px borders in a color slightly darker than the background are preferred over shadows for input fields and secondary containers to maintain a flat, modern look.

## Shapes

The shape language is defined by **rounded and organic geometry**. Sharp corners are avoided to reinforce the "friendly" and "safe" brand narrative.
- **Standard Radius:** 0.5rem (8px) for buttons and input fields.
- **Large Radius:** 1rem (16px) for post cards and featured image containers to create a "bubble" feel.
- **Full Radius:** Applied to category chips and search bars to mimic a "pill" shape, making them appear more interactive and tactile.

## Components

### Post Cards
Cards are the core of the blog. They feature a top-heavy layout with a 16:9 aspect ratio image, followed by a category chip, title, and "3 min read" metadata. Use a 16px corner radius for images.

### Buttons (CTA)
Primary buttons use the Sunset Orange background with white text. Use a "Soft Tactile" style: a subtle 2px bottom-heavy shadow to make the button look slightly raised. Corners should be rounded at 12px or fully pill-shaped.

### Category Chips
Small, rounded-full elements with a light tint of the Secondary Green or Primary Orange background and a darker version of the same color for text.

### Input Fields
Search bars and newsletter signups use a 1px border in a soft neutral tone. On focus, the border transitions to Primary Orange with a subtle outer glow.

### Lists
Article lists should use a horizontal layout on mobile: a small square thumbnail (80x80px) on the left and the headline/date on the right, separated by a soft divider line.

### Interaction States
- **Pressed State:** Elements should scale down slightly (0.98x) to provide tactile haptic-like feedback.
- **Loading State:** Use "Skeleton Screens" that mimic the rounded shape of the cards and text blocks.