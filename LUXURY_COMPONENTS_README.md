# 💎 Luxury UI Components - Vargas Joyería

Premium UI component library with **Tiffany Blue (#81D8D0)** and **Gold (#D4AF37)** accents.

## 🚀 Quick Start

### Import Components

```tsx
import {
  LuxuryButton,
  LuxuryInput,
  LuxuryCard,
  LuxuryBadge,
  LuxuryDivider,
  LuxurySkeleton,
  LuxuryTooltip,
  LuxuryIcon,
} from './app/components/ui/LuxuryComponents';
```

## 📦 Available Components

### ✨ LuxuryButton
Premium buttons with Tiffany blue gradient and gold hover effect.

```tsx
<LuxuryButton variant="primary" size="lg" icon={<Heart size={20} />}>
  Explorar Colección
</LuxuryButton>
```

**Variants:** `primary` | `secondary` | `ghost` | `link`  
**Sizes:** `sm` | `md` | `lg` | `xl`

---

### 📝 LuxuryInput
Glass morphism inputs with Tiffany blue focus glow.

```tsx
<LuxuryInput
  label="Email"
  type="email"
  icon={<Mail size={18} />}
  placeholder="tu@email.com"
/>
```

---

### 🎴 LuxuryCard
Cards with subtle shadow and gold border on hover.

```tsx
<LuxuryCard variant="glass" clickable>
  <h3>Premium Content</h3>
</LuxuryCard>
```

**Variants:** `default` | `elevated` | `glass` | `bordered`

---

### 🏷️ LuxuryBadge
Small labels with brand colors.

```tsx
<LuxuryBadge variant="gold" dot>Exclusivo</LuxuryBadge>
```

**Variants:** `primary` | `secondary` | `gold` | `outline`

---

### ➖ LuxuryDivider
Thin gold lines with ornamental center.

```tsx
<LuxuryDivider variant="ornamental" ornament="diamond" />
```

**Ornaments:** `diamond` | `sparkle` | `circle` | `none`

---

### 💀 LuxurySkeleton
Elegant loading states with shimmer.

```tsx
<LuxurySkeletonText lines={3} />
<LuxurySkeletonCard />
<LuxurySkeletonAvatar size={64} />
```

---

### 💬 LuxuryTooltip
Dark tooltips with gold accent.

```tsx
<LuxuryTooltip content="Ver detalles" position="top">
  <button>Hover me</button>
</LuxuryTooltip>
```

---

### ⭐ LuxuryIcon
Animated icon wrapper for Lucide icons.

```tsx
<LuxuryIcon icon={Gem} size={32} variant="gold" />
```

**Variants:** `default` | `gold` | `tiffany`

---

## 🎨 Brand Colors

```css
--tiffany-blue: #81D8D0;  /* Primary brand color */
--gold: #D4AF37;          /* Accent & hover states */
--charcoal: #2C2C2C;      /* Text color */
--white: #FFFFFF;         /* Backgrounds */
```

## 📱 Live Demos

### View Full Demo
```tsx
import { LuxuryUIDemo } from './app/components/LuxuryUIDemo';

<LuxuryUIDemo />
```

### View Quick Showcase
```tsx
import { LuxuryComponentShowcase } from './app/components/LuxuryComponentShowcase';

<LuxuryComponentShowcase />
```

## 🎯 Common Patterns

### Product Card
```tsx
<LuxuryCard variant="elevated">
  <LuxuryBadge variant="gold" dot>Exclusivo</LuxuryBadge>
  <h3>Anillo de Diamante</h3>
  <p>$12,500 MXN</p>
  <LuxuryButton variant="primary" icon={<ShoppingBag />} fullWidth>
    Comprar Ahora
  </LuxuryButton>
</LuxuryCard>
```

### Contact Form
```tsx
<form className="space-y-4">
  <LuxuryInput label="Nombre" type="text" />
  <LuxuryInput label="Email" type="email" icon={<Mail />} />
  <LuxuryButton variant="primary" fullWidth>Enviar</LuxuryButton>
</form>
```

### Feature Section
```tsx
<section>
  <LuxuryBadge variant="primary">Nuevo</LuxuryBadge>
  <h2>Colección Exclusiva</h2>
  <LuxuryDivider variant="ornamental" ornament="diamond" />
  <LuxuryCard variant="glass">
    <LuxuryIcon icon={Gem} variant="tiffany" />
    <p>Premium content here</p>
  </LuxuryCard>
</section>
```

## 📖 Full Documentation

See `/src/app/components/ui/LUXURY_COMPONENTS_GUIDE.md` for complete documentation.

## ✨ Features

- ✅ **Premium Animations** - Smooth micro-interactions
- ✅ **Glass Morphism** - Modern frosted glass effects
- ✅ **Brand Consistent** - Tiffany blue & gold throughout
- ✅ **Fully Responsive** - Works on all devices
- ✅ **TypeScript** - Full type safety
- ✅ **Accessible** - ARIA labels and keyboard navigation
- ✅ **Performance** - Optimized with Motion library

## 🎬 Animation Details

All components include:
- Smooth hover effects (300ms)
- Scale animations on click
- Shimmer effects on cards
- Glow effects on focus
- Floating animations on icons
- Loading states with spinners

## 🔧 Customization

All components accept standard HTML props and can be customized with:
- **className** - Add Tailwind classes
- **style** - Inline styles (when needed)
- **Standard props** - onClick, onChange, etc.

## 📦 Dependencies

- `motion/react` - Animation library
- `lucide-react` - Icon library
- `tailwindcss` - Styling

---

**Created for Vargas Joyería** 💎  
Premium Luxury Jewelry Brand
