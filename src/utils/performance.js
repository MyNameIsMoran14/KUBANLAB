// src/utils/performance.js
export const isLowPerformanceDevice = () => {
  // Проверяем производительность устройства
  const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
  const cores = navigator.hardwareConcurrency || 2;
  const memory = navigator.deviceMemory || 4;
  
  return isMobile || cores <= 4 || memory <= 4;
};

export const shouldReduceMotion = () => {
  // Проверяем настройки пользователя
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

export const getPerformanceMode = () => {
  if (isLowPerformanceDevice()) return 'ultra-low';
  if (shouldReduceMotion()) return 'low';
  return 'high';
};