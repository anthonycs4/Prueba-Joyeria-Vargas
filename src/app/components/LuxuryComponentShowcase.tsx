import { motion } from 'motion/react';
import {
  LuxuryButton,
  LuxuryInput,
  LuxuryCard,
  LuxuryBadge,
  LuxuryDivider,
  LuxuryTooltip,
  LuxuryIcon,
} from './ui/LuxuryComponents';
import { Gem, Heart, Mail, Sparkles, ShoppingBag } from 'lucide-react';

/**
 * Quick showcase of luxury components
 * Add this to any page to demonstrate the component library
 */
export function LuxuryComponentShowcase() {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-white to-[#F8FFFE]">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <LuxuryBadge variant="primary">Component Showcase</LuxuryBadge>
          <h2
            className="text-4xl md:text-5xl font-bold text-[#2C2C2C]"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Luxury UI Components
          </h2>
          <p
            className="text-lg text-[#666666] max-w-2xl mx-auto"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
          >
            Premium components with Tiffany Blue and Gold accents
          </p>
        </div>

        <LuxuryDivider variant="ornamental" ornament="diamond" />

        {/* Quick Examples Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Buttons Card */}
          <LuxuryCard variant="glass">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <LuxuryIcon icon={Gem} size={24} variant="tiffany" />
                <h3
                  className="text-xl font-bold text-[#2C2C2C]"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  Buttons
                </h3>
              </div>
              <div className="space-y-3">
                <LuxuryButton variant="primary" size="sm" fullWidth>
                  Primary Button
                </LuxuryButton>
                <LuxuryButton variant="secondary" size="sm" fullWidth>
                  Secondary Button
                </LuxuryButton>
              </div>
            </div>
          </LuxuryCard>

          {/* Input Card */}
          <LuxuryCard variant="glass">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <LuxuryIcon icon={Mail} size={24} variant="gold" />
                <h3
                  className="text-xl font-bold text-[#2C2C2C]"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  Inputs
                </h3>
              </div>
              <LuxuryInput
                type="email"
                placeholder="tu@email.com"
                icon={<Mail size={16} />}
                size="sm"
              />
            </div>
          </LuxuryCard>

          {/* Badges Card */}
          <LuxuryCard variant="glass">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <LuxuryIcon icon={Sparkles} size={24} variant="tiffany" />
                <h3
                  className="text-xl font-bold text-[#2C2C2C]"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  Badges
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                <LuxuryBadge variant="primary" size="sm">
                  Nuevo
                </LuxuryBadge>
                <LuxuryBadge variant="gold" size="sm" dot>
                  Exclusivo
                </LuxuryBadge>
                <LuxuryBadge variant="secondary" size="sm">
                  Premium
                </LuxuryBadge>
              </div>
            </div>
          </LuxuryCard>
        </div>

        {/* Interactive Examples */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Product Card Example */}
          <LuxuryCard variant="elevated">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <LuxuryBadge variant="gold" dot>
                  Exclusivo
                </LuxuryBadge>
                <LuxuryTooltip content="Agregar a favoritos" position="left">
                  <LuxuryIcon icon={Heart} variant="gold" size={24} />
                </LuxuryTooltip>
              </div>

              <div>
                <h3
                  className="text-2xl font-bold text-[#2C2C2C] mb-2"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  Anillo de Diamante
                </h3>
                <p
                  className="text-[#666666] mb-4"
                  style={{ fontFamily: 'Montserrat, sans-serif' }}
                >
                  Oro blanco de 18k con diamante central de 1.5ct
                </p>
                <div className="flex items-baseline gap-2">
                  <span
                    className="text-3xl font-bold text-[#2C2C2C]"
                    style={{ fontFamily: 'Playfair Display, serif' }}
                  >
                    $12,500
                  </span>
                  <span
                    className="text-[#999999]"
                    style={{ fontFamily: 'Montserrat, sans-serif' }}
                  >
                    MXN
                  </span>
                </div>
              </div>

              <LuxuryButton
                variant="primary"
                fullWidth
                icon={<ShoppingBag size={18} />}
              >
                Comprar Ahora
              </LuxuryButton>
            </div>
          </LuxuryCard>

          {/* Contact Form Example */}
          <LuxuryCard variant="elevated">
            <div className="space-y-4">
              <h3
                className="text-2xl font-bold text-[#2C2C2C]"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                Contáctanos
              </h3>

              <LuxuryInput
                label="Nombre"
                type="text"
                placeholder="Tu nombre completo"
                size="sm"
              />

              <LuxuryInput
                label="Email"
                type="email"
                placeholder="tu@email.com"
                icon={<Mail size={16} />}
                size="sm"
              />

              <LuxuryButton variant="primary" fullWidth>
                Enviar Mensaje
              </LuxuryButton>
            </div>
          </LuxuryCard>
        </div>

        <LuxuryDivider variant="ornamental" ornament="sparkle" />

        {/* Feature Highlights */}
        <div className="grid md:grid-cols-4 gap-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <LuxuryIcon icon={Gem} size={32} variant="tiffany" />
            <h4
              className="text-lg font-semibold text-[#2C2C2C] mt-3 mb-1"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              Premium Feel
            </h4>
            <p
              className="text-sm text-[#666666]"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              Smooth animations
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <LuxuryIcon icon={Sparkles} size={32} variant="gold" />
            <h4
              className="text-lg font-semibold text-[#2C2C2C] mt-3 mb-1"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              Micro-interactions
            </h4>
            <p
              className="text-sm text-[#666666]"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              Delightful details
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <LuxuryIcon icon={Heart} size={32} variant="tiffany" />
            <h4
              className="text-lg font-semibold text-[#2C2C2C] mt-3 mb-1"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              Brand Consistency
            </h4>
            <p
              className="text-sm text-[#666666]"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              Tiffany & Gold
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <LuxuryIcon icon={ShoppingBag} size={32} variant="gold" />
            <h4
              className="text-lg font-semibold text-[#2C2C2C] mt-3 mb-1"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              Ready to Use
            </h4>
            <p
              className="text-sm text-[#666666]"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              Production ready
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
