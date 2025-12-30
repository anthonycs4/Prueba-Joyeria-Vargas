# Luxury UI Components Guide
## Vargas Joyería Design System

Premium UI component library with Tiffany Blue (#81D8D0) and Gold (#D4AF37) accents for luxury jewelry brand.

---

## 🎨 Brand Colors

- **Tiffany Blue**: `#81D8D0` - Primary brand color
- **Gold**: `#D4AF37` - Accent and hover states
- **Charcoal**: `#2C2C2C` - Text color
- **White**: `#FFFFFF` - Backgrounds

---

## 📦 Components

### 1. LuxuryButton

Premium button component with smooth animations and hover effects.

**Props:**
- `variant`: `'primary'` | `'secondary'` | `'ghost'` | `'link'` (default: `'primary'`)
- `size`: `'sm'` | `'md'` | `'lg'` | `'xl'` (default: `'md'`)
- `loading`: `boolean` - Shows loading spinner
- `fullWidth`: `boolean` - Full width button
- `icon`: `React.ReactNode` - Icon component
- `iconPosition`: `'left'` | `'right'` (default: `'left'`)
- `disabled`: `boolean`

**Features:**
- Primary: Tiffany blue gradient with gold hover
- Secondary: Gold outline with fill on hover
- Ghost & Link variants
- Loading state with spinner
- Smooth micro-animations
- Shine effect on hover

**Example:**
```tsx
import { LuxuryButton } from './ui/LuxuryComponents';
import { Heart } from 'lucide-react';

<LuxuryButton 
  variant="primary" 
  size="lg"
  icon={<Heart size={20} />}
>
  Explorar Colección
</LuxuryButton>
```

---

### 2. LuxuryInput

Glass morphism input fields with Tiffany blue focus glow.

**Props:**
- `label`: `string` - Input label
- `error`: `string` - Error message
- `helperText`: `string` - Helper text below input
- `icon`: `React.ReactNode` - Icon component
- `iconPosition`: `'left'` | `'right'` (default: `'left'`)
- `size`: `'sm'` | `'md'` | `'lg'` (default: `'md'`)

**Features:**
- Glass morphism background
- Tiffany blue focus glow effect
- Icon support (left or right)
- Error states with validation
- Smooth animations

**Example:**
```tsx
import { LuxuryInput } from './ui/LuxuryComponents';
import { Mail } from 'lucide-react';

<LuxuryInput
  label="Email"
  type="email"
  placeholder="tu@email.com"
  icon={<Mail size={18} />}
  helperText="Nunca compartiremos tu correo"
/>
```

---

### 3. LuxuryCard

Card component with subtle shadows and gold border on hover.

**Props:**
- `variant`: `'default'` | `'elevated'` | `'glass'` | `'bordered'` (default: `'default'`)
- `hover`: `boolean` - Enable hover animations (default: `true`)
- `clickable`: `boolean` - Make card clickable

**Features:**
- Subtle shadow with smooth lift on hover
- Gold border appears on hover
- Shimmer effect animation
- Multiple variants (glass morphism, bordered, elevated)
- Clickable state with scale animation

**Example:**
```tsx
import { LuxuryCard } from './ui/LuxuryComponents';

<LuxuryCard variant="glass" clickable>
  <h3>Premium Card</h3>
  <p>Beautiful card with glassmorphism effect</p>
</LuxuryCard>
```

---

### 4. LuxuryBadge

Small labels with Tiffany blue or gold background.

**Props:**
- `variant`: `'primary'` | `'secondary'` | `'gold'` | `'outline'` (default: `'primary'`)
- `size`: `'sm'` | `'md'` | `'lg'` (default: `'md'`)
- `dot`: `boolean` - Show animated dot indicator

**Features:**
- Gradient backgrounds
- Hover scale animation
- Animated dot indicator option
- Multiple color variants

**Example:**
```tsx
import { LuxuryBadge } from './ui/LuxuryComponents';

<LuxuryBadge variant="primary" dot>
  Nuevo
</LuxuryBadge>
```

---

### 5. LuxuryDivider

Thin gold lines with ornamental center decoration.

**Props:**
- `variant`: `'simple'` | `'ornamental'` | `'gradient'` (default: `'ornamental'`)
- `thickness`: `'thin'` | `'medium'` | `'thick'` (default: `'thin'`)
- `spacing`: `'sm'` | `'md'` | `'lg'` | `'xl'` (default: `'md'`)
- `ornament`: `'diamond'` | `'sparkle'` | `'circle'` | `'none'` (default: `'diamond'`)

**Features:**
- Gold gradient lines
- Ornamental center icons (diamond, sparkle, circle)
- Animated appearance on scroll
- Multiple thickness and spacing options

**Example:**
```tsx
import { LuxuryDivider } from './ui/LuxuryComponents';

<LuxuryDivider variant="ornamental" ornament="diamond" spacing="lg" />
```

---

### 6. LuxurySkeleton

Elegant skeleton screens with shimmer effect.

**Props:**
- `variant`: `'text'` | `'circular'` | `'rectangular'` | `'card'` (default: `'text'`)
- `width`: `string | number`
- `height`: `string | number`
- `animation`: `'pulse'` | `'wave'` | `'shimmer'` (default: `'shimmer'`)

**Additional Components:**
- `LuxurySkeletonText` - Text placeholder with multiple lines
- `LuxurySkeletonCard` - Full card skeleton
- `LuxurySkeletonAvatar` - Circular avatar skeleton

**Features:**
- Dual shimmer effect (Tiffany blue and gold)
- Multiple animation types
- Preset skeleton components
- Smooth gradient backgrounds

**Example:**
```tsx
import { 
  LuxurySkeleton, 
  LuxurySkeletonText,
  LuxurySkeletonCard 
} from './ui/LuxuryComponents';

<LuxurySkeletonText lines={3} />
<LuxurySkeletonCard />
<LuxurySkeleton variant="circular" width={64} height={64} />
```

---

### 7. LuxuryTooltip

Dark tooltips with gold accent border.

**Props:**
- `content`: `React.ReactNode` - Tooltip content
- `children`: `React.ReactNode` - Element to wrap
- `position`: `'top'` | `'bottom'` | `'left'` | `'right'` (default: `'top'`)
- `delay`: `number` - Delay before showing (default: `200`ms)

**Features:**
- Dark background with gold border
- Smooth fade and scale animation
- Pulsing gold glow effect
- Arrow indicator
- Configurable delay

**Example:**
```tsx
import { LuxuryTooltip } from './ui/LuxuryComponents';

<LuxuryTooltip content="Ver detalles" position="top">
  <button>Hover me</button>
</LuxuryTooltip>
```

---

### 8. LuxuryIcon

Animated icon wrapper for Lucide icons with gold style.

**Props:**
- `icon`: `LucideIcon` - Icon component from lucide-react
- `size`: `number` (default: `24`)
- `color`: `string` - Custom color
- `animated`: `boolean` - Enable animations (default: `true`)
- `variant`: `'default'` | `'gold'` | `'tiffany'` (default: `'gold'`)
- `onClick`: `() => void` - Click handler

**Features:**
- Subtle float animation
- Hover scale and rotation
- Glow effect on hover
- Click interaction
- Gold drop shadow

**Example:**
```tsx
import { LuxuryIcon } from './ui/LuxuryComponents';
import { Gem } from 'lucide-react';

<LuxuryIcon 
  icon={Gem} 
  size={32} 
  variant="gold"
  onClick={() => console.log('clicked')}
/>
```

---

## 🎯 Usage Patterns

### Complete Form Example
```tsx
import { LuxuryInput, LuxuryButton } from './ui/LuxuryComponents';
import { Mail, Phone } from 'lucide-react';

function ContactForm() {
  return (
    <form className="space-y-6">
      <LuxuryInput
        label="Nombre Completo"
        type="text"
        placeholder="Tu nombre"
      />
      
      <LuxuryInput
        label="Email"
        type="email"
        icon={<Mail size={18} />}
        placeholder="tu@email.com"
      />
      
      <LuxuryInput
        label="Teléfono"
        type="tel"
        icon={<Phone size={18} />}
        placeholder="+52 55 1234 5678"
      />
      
      <LuxuryButton 
        variant="primary" 
        size="lg" 
        fullWidth
      >
        Enviar Mensaje
      </LuxuryButton>
    </form>
  );
}
```

### Product Card Example
```tsx
import { 
  LuxuryCard, 
  LuxuryBadge, 
  LuxuryButton,
  LuxuryTooltip,
  LuxuryIcon 
} from './ui/LuxuryComponents';
import { Heart, ShoppingBag } from 'lucide-react';

function ProductCard() {
  return (
    <LuxuryCard variant="elevated">
      <LuxuryBadge variant="gold" dot>Exclusivo</LuxuryBadge>
      
      <img src="jewelry.jpg" alt="Product" />
      
      <h3>Anillo de Diamante</h3>
      <p>$12,500 MXN</p>
      
      <div className="flex gap-2">
        <LuxuryTooltip content="Agregar a favoritos">
          <LuxuryIcon icon={Heart} variant="tiffany" />
        </LuxuryTooltip>
        
        <LuxuryButton 
          variant="primary" 
          icon={<ShoppingBag size={18} />}
          fullWidth
        >
          Comprar Ahora
        </LuxuryButton>
      </div>
    </LuxuryCard>
  );
}
```

### Loading State Example
```tsx
import { 
  LuxuryCard,
  LuxurySkeletonText,
  LuxurySkeletonAvatar 
} from './ui/LuxuryComponents';

function LoadingCard() {
  return (
    <LuxuryCard>
      <div className="flex items-center gap-4 mb-4">
        <LuxurySkeletonAvatar size={64} />
        <div className="flex-1">
          <LuxurySkeletonText lines={2} />
        </div>
      </div>
      <LuxurySkeletonText lines={4} />
    </LuxuryCard>
  );
}
```

---

## 🎨 Design Principles

1. **Premium Feel**: All components use smooth animations and premium materials (glass morphism, gradients)
2. **Brand Consistency**: Tiffany blue and gold colors throughout
3. **Micro-interactions**: Subtle animations on hover, click, and focus
4. **Accessibility**: Proper focus states, ARIA labels, keyboard navigation
5. **Performance**: Optimized animations using Motion library
6. **Responsiveness**: All components work on mobile and desktop

---

## 📱 Responsive Behavior

All components are responsive by default:
- Buttons scale properly on mobile
- Inputs expand to full width on small screens
- Cards stack in grid layouts
- Tooltips adjust position based on viewport
- Icons scale with text size

---

## 🚀 Best Practices

1. **Consistent Spacing**: Use Tailwind spacing utilities
2. **Font Families**: 
   - Headings: `Playfair Display, serif`
   - Body: `Montserrat, sans-serif`
3. **Color Usage**:
   - Primary actions: Tiffany blue
   - Accents: Gold
   - Text: Charcoal
4. **Animation Duration**: 300ms for most interactions
5. **Shadow Depth**: Subtle shadows for elevation

---

## 🎯 Import Everything

```tsx
import {
  LuxuryButton,
  LuxuryInput,
  LuxuryCard,
  LuxuryBadge,
  LuxuryDivider,
  LuxurySkeleton,
  LuxurySkeletonText,
  LuxurySkeletonCard,
  LuxurySkeletonAvatar,
  LuxuryTooltip,
  LuxuryIcon,
} from './ui/LuxuryComponents';
```

---

## 🌟 Live Demo

See `LuxuryUIDemo.tsx` for a comprehensive showcase of all components with examples.

---

**Created for Vargas Joyería**  
Premium Luxury Jewelry Brand
