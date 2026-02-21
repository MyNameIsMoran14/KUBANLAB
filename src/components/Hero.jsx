import React, { useEffect, useState, lazy, Suspense } from "react";
import { motion } from "framer-motion";
import useScrollFade from "../hooks/useScrollFade";

// Ленивая загрузка тяжелого Three.js компонента
const LightPillar = lazy(() => import("./LightPillar"));

function Hero() {
  const [ref, isVisible] = useScrollFade();
  const [offsetY, setOffsetY] = useState(0);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    
    const handleScroll = () => setOffsetY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Функция для скролла к секции
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      window.scrollTo({
        top: element.offsetTop,
        behavior: 'smooth'
      });
    }
  };

  // Фоллбэк для ленивой загрузки
  const LightPillarFallback = () => (
    <div className="light-pillar-fallback">
      <div className="fallback-gradient" />
    </div>
  );

  return (
    <section
      className={`hero ${isVisible ? "fade-in" : ""}`}
      ref={ref}
    >
      {/* ФОН с ленивой загрузкой */}
      {isMounted && (
        <Suspense fallback={<LightPillarFallback />}>
          <LightPillar
            topColor="#29ffa2"
            bottomColor="#1d8b42"
            intensity={1}
            rotationSpeed={0.3}
            glowAmount={0.002}
            pillarWidth={3}
            pillarHeight={0.4}
            noiseIntensity={0.5}
            pillarRotation={25}
            interactive={false}
            mixBlendMode="screen"
            quality="high"
            className="hero-bg"
          />
        </Suspense>
      )}

      {/* ЛОГО / НАЗВАНИЕ */}
      <motion.div 
        className="hero-brand"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        KUBANLAB
      </motion.div>

      {/* ЦЕНТРАЛЬНЫЙ ТЕКСТ */}
      <motion.div 
        className="hero-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          Сервисный центр по восстановлению данных
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          Быстрое и безопасное восстановление ваших данных
        </motion.p>

        <motion.div 
          className="hero-buttons"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.7 }}
        >
            {/* Кнопка скроллит к секции "О нас" */}
            <button 
              className="btn-outline"
              onClick={() => scrollToSection('about-section')}
            >
              Узнать больше
            </button>
            
            {/* Кнопка скроллит к секции "Контакты" */}
            <button 
              className="btn-outline"
              onClick={() => scrollToSection('contact-section')}
            >
              Связаться с нами
            </button>
        </motion.div>
      </motion.div>

      {/* Стили для фоллбэка */}
      <style jsx>{`
        .light-pillar-fallback {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: 1;
        }
        
        .fallback-gradient {
          width: 100%;
          height: 100%;
          background: linear-gradient(
            135deg,
            rgba(29, 139, 66, 0.1) 0%,
            rgba(41, 255, 162, 0.05) 50%,
            rgba(29, 139, 66, 0.1) 100%
          );
          animation: pulse 3s ease-in-out infinite;
        }
        
        @keyframes pulse {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.5; }
        }
        
        /* Адаптивный фоллбэк для мобилок */
        @media (max-width: 768px) {
          .fallback-gradient {
            animation-duration: 4s;
            opacity: 0.4;
          }
        }
      `}</style>
    </section>
  );
}

export default Hero;