// src/App.jsx
import React, { useEffect, useState } from 'react';
import { isLowPerformanceDevice } from './utils/performance';
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Contacts from "./components/Contacts";
import Footer from "./components/Footer";



function App() {
  const [performanceMode, setPerformanceMode] = useState('high');

  useEffect(() => {
    // Определяем режим производительности
    const checkPerformance = () => {
      if (isLowPerformanceDevice()) {
        setPerformanceMode('low');
        console.log('Включен режим низкой производительности');
        
        // Отключаем тяжелые анимации
        document.body.classList.add('low-performance-mode');
      }
    };

    

    checkPerformance();

    // Отслеживаем потерю фокуса (когда пользователь переключает вкладки)
    const handleVisibilityChange = () => {
      if (document.hidden) {
        // Приостанавливаем анимации когда вкладка не активна
        document.body.classList.add('tab-inactive');
      } else {
        document.body.classList.remove('tab-inactive');
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };

    
  }, []);

    

  return (
    <div className={`app ${performanceMode}-mode`}>
      <Hero performanceMode={performanceMode} />
      <About />
      <Services />
      <Contacts />
      <Footer />
    </div>
  );
}

export default App;