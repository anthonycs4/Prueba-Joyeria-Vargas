# 📱 Responsive Design System - Vargas Joyería

Complete mobile-first responsive implementation with fluid typography and adaptive layouts.

---

## 🎯 Breakpoints

```css
Mobile:  320px - 767px   (base, mobile-first)
Tablet:  768px - 1023px
Desktop: 1024px - 1439px
Large:   1440px+
```

---

## 📐 Spacing System

### Mobile (Base)
- Base unit: `4px`
- Section vertical: `48px`
- Section horizontal: `20px`
- Card gap: `16px`
- Container padding: `20px`

### Tablet (768px+)
- Base unit: `6px`
- Section vertical: `64px`
- Section horizontal: `40px`
- Card gap: `20px`
- Container padding: `40px`

### Desktop (1024px+)
- Base unit: `8px`
- Section vertical: `100px`
- Section horizontal: `80px`
- Card gap: `24px`
- Container padding: `80px`

---

## 🔤 Fluid Typography

Using CSS `clamp()` for smooth scaling across all devices:

```css
H1: clamp(32px, 5vw, 56px)   /* Mobile: 32px → Desktop: 56px */
H2: clamp(24px, 4vw, 40px)   /* Mobile: 24px → Desktop: 40px */
H3: clamp(20px, 3vw, 32px)   /* Mobile: 20px → Desktop: 32px */
H4: clamp(18px, 2.5vw, 24px) /* Mobile: 18px → Desktop: 24px */
Body: clamp(16px, 2vw, 18px) /* Mobile: 16px → Desktop: 18px */
Small: clamp(14px, 1.5vw, 16px)
```

### Usage in Components:
```tsx
<h1 className="text-heading-1">Title</h1>
<h2 className="text-heading-2">Subtitle</h2>
<p className="text-body-fluid">Body text</p>
<span className="text-small-fluid">Small text</span>
```

---

## 🎨 Component Adaptations

### Navigation

**Mobile (< 768px):**
- Hamburger menu icon (gold)
- Full-screen overlay with Tiffany blue gradient
- Large touch-friendly links (48px min-height)
- Vertical menu items with stagger animation
- Social icons at bottom in horizontal row
- Logo in top-left, close button top-right

**Desktop (>= 768px):**
- Horizontal inline layout
- Links with smooth underline hover
- Social icons on right side
- Shopping bag with badge
- Transparent → solid white on scroll
- Backdrop blur effect

```tsx
// Already implemented in /src/app/components/Navigation.tsx
```

---

### Hero Section

**Mobile (< 768px):**
- Vertical stack layout
- Heading: 32px (var(--text-h1))
- Hero height: 60vh (min 500px)
- CTA buttons full-width, stacked vertically
- Padding: 20px
- Scroll indicator hidden
- No parallax (data-parallax disabled)

**Tablet (768px - 1023px):**
- Text over image, left-aligned
- Heading: ~40px (fluid)
- Hero height: 70vh (min 600px)
- CTA buttons side-by-side
- Padding: 40px
- Scroll indicator shown

**Desktop (1024px+):**
- Full-screen centered layout
- Heading: 56px (fluid max)
- Hero height: 100vh (min 700px)
- 3D floating jewelry elements (FloatingJewelry component)
- Parallax scrolling enabled
- Gold particles animation
- CTA buttons auto-width

```tsx
// Updated in /src/app/components/HeroContent.tsx
<div className="responsive-container">
  <h1 className="text-heading-1">...</h1>
  <p className="text-body-fluid">...</p>
  <div className="flex flex-col sm:flex-row gap-4">
    <LuxuryButton fullWidth className="sm:w-auto">...</LuxuryButton>
  </div>
</div>
```

---

### Card Grids (Services, Features)

**Mobile (< 768px):**
- 1 column layout
- Cards full-width with 16px gap
- Simplified hover (tap state for touch)
- No 3D transforms
- Reduced padding: 24px → 20px
- Icon size: 28px

**Tablet (768px - 1023px):**
- 2 columns with 20px gap
- Cards lift on hover
- Moderate animations
- Icon size: 32px

**Desktop (1024px+):**
- 3-4 columns with 24px gap
- Full 3D rotation on hover
- Stagger animations
- Complex shimmer effects
- Icon size: 32px

```tsx
// Use responsive grid classes
<div className="responsive-grid-4">  {/* 1 → 2 → 3 → 4 columns */}
  {services.map((service) => (
    <ServiceCard {...service} />
  ))}
</div>

// Or specific column counts
<div className="responsive-grid-2">  {/* 1 → 2 columns */}
<div className="responsive-grid-3">  {/* 1 → 2 → 3 columns */}
```

---

### Forms & Inputs

**Mobile (< 768px):**
- Full-width inputs (w-full)
- Vertical stack layout
- 48px min-height (touch-optimized)
- 16px padding
- Tiffany blue focus glow
- Labels above inputs
- Full-width submit button

**Tablet (768px+):**
- 2-column layout where logical (name/email side-by-side)
- Auto-width buttons
- Increased padding

**Desktop (1024px+):**
- Split layout (form left, map/image right)
- Glass morphism inputs
- Gold accent animations
- Inline labels for some fields

```tsx
import { LuxuryInput, LuxuryButton } from './ui/LuxuryComponents';

<form className="space-y-4">
  {/* Mobile: stacked, Desktop: side-by-side */}
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    <LuxuryInput label="Nombre" />
    <LuxuryInput label="Email" />
  </div>
  
  <LuxuryInput label="Mensaje" />
  
  {/* Mobile: full-width, Desktop: auto */}
  <LuxuryButton fullWidth className="md:w-auto">
    Enviar
  </LuxuryButton>
</form>
```

---

### Footer

**Mobile (< 768px):**
- Vertical stack (1 column)
- All sections centered
- Social icons in horizontal row
- Reduced spacing between sections
- Copyright centered

**Tablet (768px - 1023px):**
- 2 columns layout
- Text left-aligned
- Balanced spacing
- Social icons left-aligned

**Desktop (1024px+):**
- 4 columns layout
- Full multi-column
- Inline bottom bar
- Dark Tiffany blue background
- Gold hover states on all links

```tsx
// Grid automatically adapts
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
  <div>Brand</div>
  <div>Links</div>
  <div>Contact</div>
  <div>Social</div>
</div>
```

---

## ⚡ Animation Adaptations

### Mobile (< 768px)
```css
--transition-fast: 150ms;
--transition-normal: 200ms;
--transition-slow: 250ms;
```
- Reduced motion enabled
- Simple fade-ins only
- No parallax effects
- No 3D transforms
- Faster transitions
- Disable `[data-parallax]` elements
- Disable `[data-3d-transform]` elements
- Hide `[data-complex-animation]` elements

### Tablet (768px - 1023px)
```css
--transition-fast: 200ms;
--transition-normal: 300ms;
--transition-slow: 400ms;
```
- Moderate animations
- Light parallax (reduced)
- Standard transitions
- 2D transforms only

### Desktop (1024px+)
```css
--transition-fast: 250ms;
--transition-normal: 400ms;
--transition-slow: 600ms;
```
- Full animation suite
- 3D transforms enabled
- Complex parallax
- Shimmer effects
- Gold particle animations

### Prefers Reduced Motion
```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

---

## 🎛️ Utility Classes

### Responsive Container
```tsx
<div className="responsive-container">
  {/* Max-width 1440px, responsive padding */}
</div>
```

### Responsive Section
```tsx
<section className="responsive-section">
  {/* Responsive vertical padding */}
</section>
```

### Responsive Grids
```tsx
<div className="responsive-grid">    {/* Auto columns */}
<div className="responsive-grid-2">  {/* Max 2 columns */}
<div className="responsive-grid-3">  {/* Max 3 columns */}
<div className="responsive-grid-4">  {/* Max 4 columns */}
```

### Responsive Stack
```tsx
<div className="responsive-stack">
  {/* Vertical on mobile, horizontal on tablet+ */}
</div>
```

### Hide/Show
```tsx
<div className="hide-mobile">Desktop only</div>
<div className="hide-desktop">Mobile only</div>
```

### Touch Target
```tsx
<button className="touch-target">
  {/* Min 48px height/width for touch */}
</button>
```

---

## 📏 Container Widths

```css
--container-max-width: 1440px;
--container-padding: 20px;  /* Mobile */
--container-padding: 40px;  /* Tablet */
--container-padding: 80px;  /* Desktop */
```

---

## 🎨 Responsive Images

```tsx
// Lazy loading with responsive sizing
<img 
  src="jewelry.jpg" 
  alt="Ring"
  loading="lazy"
  className="w-full h-auto object-cover"
  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
/>
```

---

## 🔧 Testing Viewports

### Test these specific widths:
- **Mobile**: 375px (iPhone), 414px (iPhone Plus)
- **Tablet**: 768px (iPad Portrait), 1024px (iPad Landscape)
- **Desktop**: 1440px, 1920px

### Chrome DevTools:
1. Open DevTools (F12)
2. Toggle device toolbar (Ctrl+Shift+M)
3. Select device or enter custom dimensions
4. Test portrait and landscape orientations

---

## 📦 Implementation Checklist

- ✅ Responsive CSS variables (`/src/styles/responsive.css`)
- ✅ Fluid typography with clamp()
- ✅ Responsive navigation with hamburger menu
- ✅ Hero section mobile/tablet/desktop layouts
- ✅ Service cards responsive grid
- ✅ Footer multi-column responsive
- ✅ Touch-optimized buttons (48px min)
- ✅ Reduced motion support
- ✅ Responsive utility classes
- ✅ Animation adaptations per device

---

## 🚀 Quick Start

1. **Import responsive CSS** (already done):
```tsx
// In /src/styles/index.css
@import './responsive.css';
```

2. **Use responsive classes**:
```tsx
<section className="responsive-section">
  <div className="responsive-container">
    <div className="responsive-grid-3">
      <Card />
      <Card />
      <Card />
    </div>
  </div>
</section>
```

3. **Use fluid typography**:
```tsx
<h1 className="text-heading-1">Title</h1>
<p className="text-body-fluid">Content</p>
```

4. **Stack vs. Horizontal**:
```tsx
<div className="flex flex-col md:flex-row gap-4">
  <Button fullWidth className="md:w-auto" />
  <Button fullWidth className="md:w-auto" />
</div>
```

---

## 📱 Mobile-First Approach

All styles are written mobile-first:

```css
/* Base (Mobile) */
.element {
  padding: 20px;
  font-size: 16px;
}

/* Tablet */
@media (min-width: 768px) {
  .element {
    padding: 40px;
    font-size: 18px;
  }
}

/* Desktop */
@media (min-width: 1024px) {
  .element {
    padding: 80px;
    font-size: 20px;
  }
}
```

---

**Created for Vargas Joyería** 💎  
Mobile-First Responsive Design System
