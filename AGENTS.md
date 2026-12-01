# Trendora project guidelines

Apply these guidelines to every future Trendora page, component, and feature.

## Product and visual direction

- Build a premium multi-brand fashion marketplace for men and women.
- Keep the existing light-default and dark themes, brand identity, spacing system, and editorial streetwear direction consistent.
- Aim for luxury fashion editorial, premium streetwear, and high-end lookbook art direction.
- Avoid generic template layouts, excessive decoration, and unnecessary gradients or motion.
- Do not redesign working sections unless the user clearly asks for a redesign.

## Photography

- Use relevant, high-quality fashion campaign or product photography.
- Keep product image ratios consistent and use distinct images for distinct products.
- Centralize product image URLs in catalogue data; prefer local assets when practical.
- Use responsive image delivery, lazy-load below-the-fold imagery, and provide image fallbacks.
- Avoid blurry, distorted, or unrelated photography.

## Motion and performance

- Use purposeful, restrained transitions for page changes, hero copy, section reveals, menus, image zoom, and shopping feedback.
- Prefer GPU-friendly opacity and transform animations; avoid unnecessary animation libraries and repeated network requests.
- Lazy-load below-the-fold media, avoid unnecessary re-renders, and keep shopping and navigation interactions fast on ordinary laptops and phones.
- Respect `prefers-reduced-motion` for all nonessential animations.
- Do not trade usability or performance for visual effects.

## Experience and responsive behavior

- Keep search easy to reach, navigation consistent, and cart and wishlist accessible.
- Keep filters and sorting functional and responsive across phone, tablet, and desktop widths.
- Preserve the global Light/Dark theme provider and shared tokens; Light Mode remains the first-visit default.
- Keep typography, spacing, and brand expression consistent across themes.
- Favor semantic HTML, accessible names, visible focus states, and touch-friendly controls.

## Engineering

- Use modular React components, reusable UI, and data separate from presentation.
- Preserve existing routes, cart, wishlist, theme, and other working behavior when extending the site.
- Avoid unnecessary dependencies and keep the architecture ready for future API/database integration.
- Prefer focused changes that fit the established project structure; do not duplicate existing components or data.
