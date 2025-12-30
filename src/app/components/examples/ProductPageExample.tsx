import { useState } from 'react';
import { motion } from 'motion/react';
import {
  LuxuryButton,
  LuxuryInput,
  LuxuryCard,
  LuxuryBadge,
  LuxuryDivider,
  LuxuryTooltip,
  LuxuryIcon,
  LuxurySkeleton,
  LuxurySkeletonCard,
} from '../ui/LuxuryComponents';
import {
  Heart,
  ShoppingBag,
  Share2,
  Star,
  Gem,
  Shield,
  Sparkles,
  Award,
  Mail,
  Phone,
  MessageCircle,
} from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

/**
 * Complete Product Page Example
 * Demonstrates all luxury components in a real-world scenario
 */
export function ProductPageExample() {
  const [loading, setLoading] = useState(false);
  const [favorite, setFavorite] = useState(false);
  const [selectedSize, setSelectedSize] = useState('7');
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      alert('¡Añadido al carrito!');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-[#F8FFFE] to-[#E8F7F6] py-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 mb-8 text-sm" style={{ fontFamily: 'Montserrat, sans-serif' }}>
          <span className="text-[#81D8D0] hover:underline cursor-pointer">Inicio</span>
          <span className="text-[#999999]">/</span>
          <span className="text-[#81D8D0] hover:underline cursor-pointer">Anillos</span>
          <span className="text-[#999999]">/</span>
          <span className="text-[#2C2C2C]">Anillo de Diamante Premium</span>
        </div>

        {/* Main Product Section */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Product Images */}
          <div className="space-y-4">
            <LuxuryCard variant="elevated">
              <div className="aspect-square bg-gradient-to-br from-[#F8FFFE] to-[#E8F7F6] rounded-lg flex items-center justify-center">
                <LuxuryIcon icon={Gem} size={120} variant="tiffany" />
              </div>

              {/* Image Gallery Thumbnails */}
              <div className="grid grid-cols-4 gap-2 mt-4">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="aspect-square bg-gradient-to-br from-[#F8FFFE] to-[#E8F7F6] rounded-lg cursor-pointer hover:ring-2 hover:ring-[#81D8D0] transition-all"
                  />
                ))}
              </div>
            </LuxuryCard>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            {/* Header */}
            <div>
              <div className="flex items-start justify-between mb-3">
                <div className="space-y-2">
                  <LuxuryBadge variant="gold" dot>
                    Exclusivo
                  </LuxuryBadge>
                  <h1
                    className="text-4xl md:text-5xl font-bold text-[#2C2C2C]"
                    style={{ fontFamily: 'Playfair Display, serif' }}
                  >
                    Anillo de Diamante Premium
                  </h1>
                </div>

                <div className="flex gap-2">
                  <LuxuryTooltip content={favorite ? 'Quitar de favoritos' : 'Agregar a favoritos'}>
                    <motion.div
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setFavorite(!favorite)}
                    >
                      <LuxuryIcon
                        icon={Heart}
                        size={28}
                        variant={favorite ? 'gold' : 'tiffany'}
                      />
                    </motion.div>
                  </LuxuryTooltip>

                  <LuxuryTooltip content="Compartir">
                    <LuxuryIcon icon={Share2} size={28} variant="tiffany" />
                  </LuxuryTooltip>
                </div>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-2">
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} size={18} fill="#D4AF37" color="#D4AF37" />
                  ))}
                </div>
                <span className="text-sm text-[#666666]" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  (127 reseñas)
                </span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-3 mt-4">
                <span
                  className="text-5xl font-bold text-[#2C2C2C]"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  $12,500
                </span>
                <span
                  className="text-xl text-[#999999]"
                  style={{ fontFamily: 'Montserrat, sans-serif' }}
                >
                  MXN
                </span>
              </div>
            </div>

            <LuxuryDivider variant="simple" spacing="sm" />

            {/* Description */}
            <div>
              <h3
                className="text-xl font-semibold text-[#2C2C2C] mb-3"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                Descripción
              </h3>
              <p
                className="text-[#666666] leading-relaxed"
                style={{ fontFamily: 'Montserrat, sans-serif' }}
              >
                Anillo de compromiso en oro blanco de 18 quilates con diamante central de 1.5 quilates,
                talla brillante. Los diamantes laterales suman 0.3 quilates adicionales. Certificado GIA incluido.
              </p>
            </div>

            {/* Size Selection */}
            <div>
              <label
                className="block text-sm font-semibold text-[#2C2C2C] mb-2"
                style={{ fontFamily: 'Montserrat, sans-serif' }}
              >
                Talla del Anillo
              </label>
              <div className="flex gap-2">
                {['5', '6', '7', '8', '9'].map((size) => (
                  <motion.button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`
                      px-4 py-2 rounded-lg border-2 transition-all
                      ${
                        selectedSize === size
                          ? 'border-[#81D8D0] bg-[#81D8D0] text-white'
                          : 'border-[#E5E5E5] hover:border-[#81D8D0]'
                      }
                    `}
                    style={{ fontFamily: 'Montserrat, sans-serif' }}
                  >
                    {size}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div>
              <label
                className="block text-sm font-semibold text-[#2C2C2C] mb-2"
                style={{ fontFamily: 'Montserrat, sans-serif' }}
              >
                Cantidad
              </label>
              <div className="flex items-center gap-3">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 rounded-full border-2 border-[#81D8D0] text-[#81D8D0] font-bold"
                >
                  -
                </motion.button>
                <span
                  className="text-2xl font-semibold text-[#2C2C2C] w-12 text-center"
                  style={{ fontFamily: 'Montserrat, sans-serif' }}
                >
                  {quantity}
                </span>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 rounded-full border-2 border-[#81D8D0] text-[#81D8D0] font-bold"
                >
                  +
                </motion.button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <LuxuryButton
                variant="primary"
                size="lg"
                fullWidth
                icon={<ShoppingBag size={20} />}
                loading={loading}
                onClick={handleAddToCart}
              >
                {loading ? 'Agregando...' : 'Agregar al Carrito'}
              </LuxuryButton>
            </div>

            {/* Features */}
            <LuxuryCard variant="glass">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <LuxuryIcon icon={Shield} size={24} variant="tiffany" />
                  <div>
                    <h4
                      className="font-semibold text-[#2C2C2C] text-sm"
                      style={{ fontFamily: 'Montserrat, sans-serif' }}
                    >
                      Garantía de por Vida
                    </h4>
                    <p
                      className="text-xs text-[#666666]"
                      style={{ fontFamily: 'Montserrat, sans-serif' }}
                    >
                      Certificado incluido
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <LuxuryIcon icon={Sparkles} size={24} variant="gold" />
                  <div>
                    <h4
                      className="font-semibold text-[#2C2C2C] text-sm"
                      style={{ fontFamily: 'Montserrat, sans-serif' }}
                    >
                      Envío Gratis
                    </h4>
                    <p
                      className="text-xs text-[#666666]"
                      style={{ fontFamily: 'Montserrat, sans-serif' }}
                    >
                      A toda la República
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <LuxuryIcon icon={Award} size={24} variant="tiffany" />
                  <div>
                    <h4
                      className="font-semibold text-[#2C2C2C] text-sm"
                      style={{ fontFamily: 'Montserrat, sans-serif' }}
                    >
                      Calidad Premium
                    </h4>
                    <p
                      className="text-xs text-[#666666]"
                      style={{ fontFamily: 'Montserrat, sans-serif' }}
                    >
                      Oro 18k certificado
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <LuxuryIcon icon={Gem} size={24} variant="gold" />
                  <div>
                    <h4
                      className="font-semibold text-[#2C2C2C] text-sm"
                      style={{ fontFamily: 'Montserrat, sans-serif' }}
                    >
                      Diseño Exclusivo
                    </h4>
                    <p
                      className="text-xs text-[#666666]"
                      style={{ fontFamily: 'Montserrat, sans-serif' }}
                    >
                      Pieza única
                    </p>
                  </div>
                </div>
              </div>
            </LuxuryCard>
          </div>
        </div>

        <LuxuryDivider variant="ornamental" ornament="diamond" />

        {/* Contact Section */}
        <div className="grid md:grid-cols-2 gap-8 mt-16">
          <LuxuryCard variant="elevated">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <LuxuryIcon icon={MessageCircle} size={32} variant="tiffany" />
                <h3
                  className="text-2xl font-bold text-[#2C2C2C]"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  ¿Tienes Preguntas?
                </h3>
              </div>
              <p
                className="text-[#666666]"
                style={{ fontFamily: 'Montserrat, sans-serif' }}
              >
                Nuestros expertos están listos para ayudarte a encontrar la pieza perfecta.
              </p>

              <LuxuryInput
                label="Tu Email"
                type="email"
                placeholder="tu@email.com"
                icon={<Mail size={18} />}
                size="sm"
              />

              <LuxuryInput
                label="Teléfono"
                type="tel"
                placeholder="+52 55 1234 5678"
                icon={<Phone size={18} />}
                size="sm"
              />

              <LuxuryButton variant="primary" fullWidth>
                Contactar Asesor
              </LuxuryButton>
            </div>
          </LuxuryCard>

          <LuxuryCard variant="elevated">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <LuxuryIcon icon={Sparkles} size={32} variant="gold" />
                <h3
                  className="text-2xl font-bold text-[#2C2C2C]"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  Personalización
                </h3>
              </div>
              <p
                className="text-[#666666]"
                style={{ fontFamily: 'Montserrat, sans-serif' }}
              >
                Cada pieza puede ser personalizada según tus preferencias. Agenda una cita con nuestros diseñadores.
              </p>

              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-[#81D8D0]" />
                  <span
                    className="text-sm text-[#666666]"
                    style={{ fontFamily: 'Montserrat, sans-serif' }}
                  >
                    Grabado personalizado incluido
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-[#81D8D0]" />
                  <span
                    className="text-sm text-[#666666]"
                    style={{ fontFamily: 'Montserrat, sans-serif' }}
                  >
                    Opciones de tamaño de diamante
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-[#81D8D0]" />
                  <span
                    className="text-sm text-[#666666]"
                    style={{ fontFamily: 'Montserrat, sans-serif' }}
                  >
                    Selección de metal (oro blanco, amarillo, rosa)
                  </span>
                </div>
              </div>

              <LuxuryButton variant="secondary" fullWidth>
                Agendar Cita
              </LuxuryButton>
            </div>
          </LuxuryCard>
        </div>
      </div>
    </div>
  );
}
