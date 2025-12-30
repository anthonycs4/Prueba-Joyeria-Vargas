import { motion } from 'motion/react';

// Este componente es solo para demostración visual
export function NavigationDemo() {
  return (
    <div className="min-h-screen pt-32 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-6"
        >
          <h1
            className="text-5xl mb-4"
            style={{
              fontFamily: 'Playfair Display, serif',
              fontWeight: 700,
              color: '#2C2C2C',
            }}
          >
            Navegación Premium
          </h1>
          
          <div className="space-y-4 text-left bg-white/50 backdrop-blur-sm rounded-2xl p-8 border border-[#81D8D0]/20">
            <h2
              className="text-2xl mb-4"
              style={{
                fontFamily: 'Playfair Display, serif',
                fontWeight: 600,
                color: '#81D8D0',
              }}
            >
              ✨ Características Implementadas:
            </h2>
            
            <div className="space-y-3 text-[#2C2C2C]">
              <div className="flex items-start gap-3">
                <span className="text-[#D4AF37] text-xl">•</span>
                <p><strong>Sticky Navigation</strong> - Transparente que se vuelve blanco con glass morphism al hacer scroll</p>
              </div>
              
              <div className="flex items-start gap-3">
                <span className="text-[#D4AF37] text-xl">•</span>
                <p><strong>Logo Dorado Animado</strong> - Con efecto de glow pulsante</p>
              </div>
              
              <div className="flex items-start gap-3">
                <span className="text-[#D4AF37] text-xl">•</span>
                <p><strong>Menú Central</strong> - Con smooth underline animation en hover (gradient Tiffany → Gold)</p>
              </div>
              
              <div className="flex items-start gap-3">
                <span className="text-[#D4AF37] text-xl">•</span>
                <p><strong>Estado Activo Tiffany Blue</strong> - Items seleccionados resaltados</p>
              </div>
              
              <div className="flex items-start gap-3">
                <span className="text-[#D4AF37] text-xl">•</span>
                <p><strong>Iconos Sociales</strong> - Instagram y WhatsApp con hover dorado</p>
              </div>
              
              <div className="flex items-start gap-3">
                <span className="text-[#D4AF37] text-xl">•</span>
                <p><strong>Shopping Bag Animado</strong> - Con badge de contador y animación de shake en hover</p>
              </div>
              
              <div className="flex items-start gap-3">
                <span className="text-[#D4AF37] text-xl">•</span>
                <p><strong>Menú Móvil Full-Screen</strong> - Overlay con fondo Tiffany Blue gradient y partículas doradas flotantes</p>
              </div>
              
              <div className="flex items-start gap-3">
                <span className="text-[#D4AF37] text-xl">•</span>
                <p><strong>Glass Morphism</strong> - Backdrop blur de 20px con transparencia premium</p>
              </div>
              
              <div className="flex items-start gap-3">
                <span className="text-[#D4AF37] text-xl">•</span>
                <p><strong>Transiciones Suaves</strong> - Todas las animaciones con cubic-bezier timing</p>
              </div>
              
              <div className="flex items-start gap-3">
                <span className="text-[#D4AF37] text-xl">•</span>
                <p><strong>Scroll Lock</strong> - El body se bloquea cuando el menú móvil está abierto</p>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="bg-gradient-to-r from-[#81D8D0] to-[#6BC2BA] rounded-2xl p-6 text-white"
          >
            <p className="text-lg mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              💡 <strong>Tip:</strong> Prueba hacer scroll hacia abajo para ver el efecto de glass morphism
            </p>
            <p className="text-sm opacity-90">
              En móvil, haz clic en el menú hamburguesa para ver el overlay full-screen
            </p>
          </motion.div>
        </motion.div>

        {/* Spacer para poder hacer scroll */}
        <div className="h-[150vh]" />
      </div>
    </div>
  );
}
