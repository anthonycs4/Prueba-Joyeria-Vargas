import { useRef } from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { motion } from 'motion/react';

interface ImageCarouselProps {
  images: { url: string; alt: string }[];
}

export function ImageCarousel({ images }: ImageCarouselProps) {
  const sliderRef = useRef<Slider>(null);

  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    fade: true,
    cssEase: 'cubic-bezier(0.4, 0, 0.2, 1)',
    arrows: false,
    pauseOnHover: true,
  };

  return (
    <div className="relative w-full h-full overflow-hidden rounded-2xl">
      <Slider ref={sliderRef} {...settings}>
        {images.map((image, index) => (
          <div key={index} className="relative aspect-[4/5] overflow-hidden">
            <motion.img
              src={image.url}
              alt={image.alt}
              className="w-full h-full object-cover"
              initial={{ scale: 1.1 }}
              whileInView={{ scale: 1 }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(to bottom, rgba(129, 216, 208, 0.05) 0%, rgba(212, 175, 55, 0.08) 100%)',
              }}
            />
          </div>
        ))}
      </Slider>

      {/* Custom Dot Navigation Styling */}
      <style>{`
        .slick-dots {
          bottom: 24px;
        }
        
        .slick-dots li button:before {
          font-size: 10px;
          color: #D4AF37;
          opacity: 0.4;
        }
        
        .slick-dots li.slick-active button:before {
          opacity: 1;
          color: #D4AF37;
        }
        
        .slick-dots li button:hover:before {
          opacity: 0.7;
        }
      `}</style>
    </div>
  );
}
