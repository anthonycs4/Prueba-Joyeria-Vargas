import { useState } from 'react';
import { motion } from 'motion/react';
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
import {
  Gem,
  Heart,
  ShoppingBag,
  Mail,
  Phone,
  Sparkles,
  Star,
  Award,
  Crown,
  Search,
  User,
} from 'lucide-react';

export function LuxuryUIDemo() {
  const [loading, setLoading] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [showSkeleton, setShowSkeleton] = useState(false);

  const handleSubmit = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-[#F8FFFE] to-[#E8F7F6] py-16 px-4">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-4"
        >
          <LuxuryBadge variant="primary" size="md">
            UI Component Library
          </LuxuryBadge>
          <h1
            className="text-5xl md:text-6xl font-bold text-[#2C2C2C]"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Luxury Components
          </h1>
          <p
            className="text-xl text-[#666666] max-w-2xl mx-auto"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
          >
            Premium UI components for Vargas Joyería with Tiffany Blue and Gold accents
          </p>
        </motion.div>

        <LuxuryDivider variant="ornamental" ornament="diamond" />

        {/* Buttons Section */}
        <section className="space-y-6">
          <h2
            className="text-3xl font-bold text-[#2C2C2C] flex items-center gap-3"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            <LuxuryIcon icon={Gem} variant="gold" />
            Buttons
          </h2>

          <LuxuryCard variant="glass" hover={false}>
            <div className="space-y-6">
              {/* Primary Buttons */}
              <div>
                <h3 className="text-lg font-semibold text-[#2C2C2C] mb-3" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  Primary Buttons
                </h3>
                <div className="flex flex-wrap gap-4">
                  <LuxuryButton size="sm" variant="primary">
                    Small
                  </LuxuryButton>
                  <LuxuryButton size="md" variant="primary">
                    Medium
                  </LuxuryButton>
                  <LuxuryButton size="lg" variant="primary">
                    Large
                  </LuxuryButton>
                  <LuxuryButton size="xl" variant="primary">
                    Extra Large
                  </LuxuryButton>
                </div>
              </div>

              {/* Secondary Buttons */}
              <div>
                <h3 className="text-lg font-semibold text-[#2C2C2C] mb-3" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  Secondary Buttons
                </h3>
                <div className="flex flex-wrap gap-4">
                  <LuxuryButton size="md" variant="secondary">
                    Outline Gold
                  </LuxuryButton>
                  <LuxuryButton size="md" variant="secondary" icon={<Heart size={18} />}>
                    With Icon
                  </LuxuryButton>
                  <LuxuryButton size="md" variant="secondary" icon={<ShoppingBag size={18} />} iconPosition="right">
                    Icon Right
                  </LuxuryButton>
                </div>
              </div>

              {/* Other Variants */}
              <div>
                <h3 className="text-lg font-semibold text-[#2C2C2C] mb-3" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  Other Variants
                </h3>
                <div className="flex flex-wrap gap-4">
                  <LuxuryButton size="md" variant="ghost">
                    Ghost Button
                  </LuxuryButton>
                  <LuxuryButton size="md" variant="link">
                    Link Button
                  </LuxuryButton>
                  <LuxuryButton size="md" variant="primary" loading={loading} onClick={handleSubmit}>
                    {loading ? 'Loading...' : 'Click to Load'}
                  </LuxuryButton>
                  <LuxuryButton size="md" variant="primary" disabled>
                    Disabled
                  </LuxuryButton>
                </div>
              </div>

              {/* Full Width */}
              <div>
                <h3 className="text-lg font-semibold text-[#2C2C2C] mb-3" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  Full Width
                </h3>
                <LuxuryButton size="lg" variant="primary" fullWidth icon={<Sparkles size={20} />}>
                  Explorar Colección Completa
                </LuxuryButton>
              </div>
            </div>
          </LuxuryCard>
        </section>

        <LuxuryDivider variant="gradient" />

        {/* Input Fields Section */}
        <section className="space-y-6">
          <h2
            className="text-3xl font-bold text-[#2C2C2C] flex items-center gap-3"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            <LuxuryIcon icon={Mail} variant="gold" />
            Input Fields
          </h2>

          <LuxuryCard variant="glass" hover={false}>
            <div className="space-y-6 max-w-2xl">
              <LuxuryInput
                label="Email Address"
                type="email"
                placeholder="tu@email.com"
                icon={<Mail size={18} />}
                helperText="Nunca compartiremos tu correo electrónico"
              />

              <LuxuryInput
                label="Teléfono"
                type="tel"
                placeholder="+52 55 1234 5678"
                icon={<Phone size={18} />}
                iconPosition="left"
              />

              <LuxuryInput
                label="Buscar Joyas"
                type="text"
                placeholder="Anillos, collares, pulseras..."
                icon={<Search size={18} />}
                size="lg"
              />

              <LuxuryInput
                label="Campo con Error"
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                error={inputValue.length > 0 && inputValue.length < 5 ? 'Debe tener al menos 5 caracteres' : ''}
                icon={<User size={18} />}
              />

              <LuxuryInput
                label="Campo Deshabilitado"
                type="text"
                value="Campo no editable"
                disabled
              />
            </div>
          </LuxuryCard>
        </section>

        <LuxuryDivider variant="ornamental" ornament="sparkle" />

        {/* Cards Section */}
        <section className="space-y-6">
          <h2
            className="text-3xl font-bold text-[#2C2C2C] flex items-center gap-3"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            <LuxuryIcon icon={Star} variant="gold" />
            Cards
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <LuxuryCard variant="default">
              <LuxuryIcon icon={Gem} size={32} variant="tiffany" />
              <h3 className="text-xl font-bold text-[#2C2C2C] mt-4 mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
                Default Card
              </h3>
              <p className="text-[#666666]" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                Standard shadow with hover lift
              </p>
            </LuxuryCard>

            <LuxuryCard variant="elevated">
              <LuxuryIcon icon={Crown} size={32} variant="gold" />
              <h3 className="text-xl font-bold text-[#2C2C2C] mt-4 mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
                Elevated Card
              </h3>
              <p className="text-[#666666]" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                Enhanced shadow depth
              </p>
            </LuxuryCard>

            <LuxuryCard variant="glass">
              <LuxuryIcon icon={Sparkles} size={32} variant="tiffany" />
              <h3 className="text-xl font-bold text-[#2C2C2C] mt-4 mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
                Glass Card
              </h3>
              <p className="text-[#666666]" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                Glassmorphism effect
              </p>
            </LuxuryCard>

            <LuxuryCard variant="bordered" clickable>
              <LuxuryIcon icon={Award} size={32} variant="gold" />
              <h3 className="text-xl font-bold text-[#2C2C2C] mt-4 mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
                Clickable Card
              </h3>
              <p className="text-[#666666]" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                Click me for interaction
              </p>
            </LuxuryCard>
          </div>
        </section>

        <LuxuryDivider variant="ornamental" ornament="circle" />

        {/* Badges Section */}
        <section className="space-y-6">
          <h2
            className="text-3xl font-bold text-[#2C2C2C] flex items-center gap-3"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            <LuxuryIcon icon={Award} variant="gold" />
            Badges
          </h2>

          <LuxuryCard variant="glass" hover={false}>
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-[#2C2C2C] mb-3" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  Variants
                </h3>
                <div className="flex flex-wrap gap-3">
                  <LuxuryBadge variant="primary">Primary</LuxuryBadge>
                  <LuxuryBadge variant="secondary">Secondary</LuxuryBadge>
                  <LuxuryBadge variant="gold">Gold</LuxuryBadge>
                  <LuxuryBadge variant="outline">Outline</LuxuryBadge>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-[#2C2C2C] mb-3" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  Sizes
                </h3>
                <div className="flex flex-wrap items-center gap-3">
                  <LuxuryBadge variant="primary" size="sm">Small</LuxuryBadge>
                  <LuxuryBadge variant="primary" size="md">Medium</LuxuryBadge>
                  <LuxuryBadge variant="primary" size="lg">Large</LuxuryBadge>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-[#2C2C2C] mb-3" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  With Dot Indicator
                </h3>
                <div className="flex flex-wrap gap-3">
                  <LuxuryBadge variant="primary" dot>Nuevo</LuxuryBadge>
                  <LuxuryBadge variant="gold" dot>Exclusivo</LuxuryBadge>
                  <LuxuryBadge variant="secondary" dot>En Stock</LuxuryBadge>
                </div>
              </div>
            </div>
          </LuxuryCard>
        </section>

        <LuxuryDivider variant="simple" />

        {/* Tooltips Section */}
        <section className="space-y-6">
          <h2
            className="text-3xl font-bold text-[#2C2C2C] flex items-center gap-3"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            <LuxuryIcon icon={Sparkles} variant="gold" />
            Tooltips & Icons
          </h2>

          <LuxuryCard variant="glass" hover={false}>
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-[#2C2C2C] mb-3" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  Tooltip Positions
                </h3>
                <div className="flex flex-wrap gap-8 items-center justify-center py-8">
                  <LuxuryTooltip content="Tooltip arriba" position="top">
                    <LuxuryButton variant="secondary" size="sm">Hover - Top</LuxuryButton>
                  </LuxuryTooltip>

                  <LuxuryTooltip content="Tooltip abajo" position="bottom">
                    <LuxuryButton variant="secondary" size="sm">Hover - Bottom</LuxuryButton>
                  </LuxuryTooltip>

                  <LuxuryTooltip content="Tooltip izquierda" position="left">
                    <LuxuryButton variant="secondary" size="sm">Hover - Left</LuxuryButton>
                  </LuxuryTooltip>

                  <LuxuryTooltip content="Tooltip derecha" position="right">
                    <LuxuryButton variant="secondary" size="sm">Hover - Right</LuxuryButton>
                  </LuxuryTooltip>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-[#2C2C2C] mb-3" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  Animated Icons
                </h3>
                <div className="flex flex-wrap gap-6">
                  <LuxuryTooltip content="Joyas Premium">
                    <LuxuryIcon icon={Gem} size={32} variant="tiffany" />
                  </LuxuryTooltip>

                  <LuxuryTooltip content="Favoritos">
                    <LuxuryIcon icon={Heart} size={32} variant="gold" />
                  </LuxuryTooltip>

                  <LuxuryTooltip content="Carrito de Compras">
                    <LuxuryIcon icon={ShoppingBag} size={32} variant="tiffany" />
                  </LuxuryTooltip>

                  <LuxuryTooltip content="Premio de Excelencia">
                    <LuxuryIcon icon={Award} size={32} variant="gold" />
                  </LuxuryTooltip>

                  <LuxuryTooltip content="Corona de Lujo">
                    <LuxuryIcon icon={Crown} size={32} variant="tiffany" />
                  </LuxuryTooltip>

                  <LuxuryTooltip content="Brillo Especial">
                    <LuxuryIcon icon={Sparkles} size={32} variant="gold" />
                  </LuxuryTooltip>
                </div>
              </div>
            </div>
          </LuxuryCard>
        </section>

        <LuxuryDivider variant="ornamental" ornament="diamond" />

        {/* Loading States Section */}
        <section className="space-y-6">
          <h2
            className="text-3xl font-bold text-[#2C2C2C] flex items-center gap-3"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            <LuxuryIcon icon={Sparkles} variant="gold" />
            Loading States
          </h2>

          <LuxuryCard variant="glass" hover={false}>
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <LuxuryButton
                  variant={showSkeleton ? 'secondary' : 'primary'}
                  onClick={() => setShowSkeleton(!showSkeleton)}
                >
                  {showSkeleton ? 'Hide Skeletons' : 'Show Skeletons'}
                </LuxuryButton>
              </div>

              {showSkeleton && (
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-[#2C2C2C]" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                      Text Skeleton
                    </h3>
                    <LuxurySkeletonText lines={4} />
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-[#2C2C2C]" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                      Card Skeleton
                    </h3>
                    <LuxurySkeletonCard />
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-[#2C2C2C]" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                      Avatar Skeletons
                    </h3>
                    <div className="flex gap-4">
                      <LuxurySkeletonAvatar size={48} />
                      <LuxurySkeletonAvatar size={64} />
                      <LuxurySkeletonAvatar size={80} />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-[#2C2C2C]" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                      Custom Skeletons
                    </h3>
                    <div className="space-y-3">
                      <LuxurySkeleton variant="rectangular" height="60px" />
                      <LuxurySkeleton variant="text" width="80%" />
                      <LuxurySkeleton variant="text" width="60%" />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </LuxuryCard>
        </section>

        <LuxuryDivider variant="ornamental" ornament="sparkle" spacing="xl" />

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center space-y-4 py-8"
        >
          <LuxuryBadge variant="gold" size="lg">
            Vargas Joyería
          </LuxuryBadge>
          <p
            className="text-[#666666]"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
          >
            Premium UI Components • Tiffany Blue & Gold • Luxury Design System
          </p>
        </motion.div>
      </div>
    </div>
  );
}
