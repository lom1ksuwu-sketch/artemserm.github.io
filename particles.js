const canvas = document.getElementById('particles');

if (canvas) {
  const ctx = canvas.getContext('2d');
  
  let particles = [];
  let animationId = null;
  
  function initParticles() {
    const count = Math.min(100, Math.floor((window.innerWidth * window.innerHeight) / 6000));
    
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.3 + 0.6,
      vx: (Math.random() - 0.5) * 0.2, // Горизонтальное движение
      vy: Math.random() * 0.5 + 0.3,   // Вертикальное движение
      opacity: Math.random() * 0.6 + 0.4,
      sway: Math.random() * 0.02 + 0.01, // Колебание как у листа
      swayPhase: Math.random() * Math.PI * 2 // Фаза колебания
    }));
  }
  
  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = Math.max(
      document.documentElement.scrollHeight,
      document.documentElement.clientHeight
    );
    initParticles();
  }
  
  window.addEventListener('resize', resize);
  window.addEventListener('load', resize);
  
  function draw() {
    // Полностью очищаем canvas без следов
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    const light = document.body.classList.contains('light');
    const time = Date.now() * 0.001; // Время для анимации
    
    particles.forEach(p => {
      // Обновляем фазу колебания
      p.swayPhase += p.sway;
      
      // Добавляем колебание по X как у падающего листа
      const swayX = Math.sin(p.swayPhase) * 1.5;
      
      // Обновляем позицию с колебаниями
      p.x += p.vx + Math.sin(time + p.y * 0.01) * 0.05;
      p.y += p.vy + Math.cos(time + p.x * 0.01) * 0.03;
      
      // Если частица ушла за нижний край, возвращаем её случайно наверх
      if (p.y > canvas.height + 20) {
        p.y = -20;
        p.x = Math.random() * canvas.width;
        // Сбрасываем скорость для разнообразия
        p.vx = (Math.random() - 0.5) * 0.25;
        p.vy = Math.random() * 0.5 + 0.3;
      }
      
      // Если ушла за боковые края, возвращаем с другой стороны
      if (p.x > canvas.width + 20) {
        p.x = -20;
      } else if (p.x < -20) {
        p.x = canvas.width + 20;
      }
      
      // Цвет частиц в зависимости от темы
      if (light) {
        // Яркие оранжево-красные частицы для светлой темы (как осенние листья)
        const hue = Math.sin(time + p.x * 0.001) * 10 + 10; // От 0 до 20 (красный-оранжевый)
        ctx.fillStyle = `hsla(${hue}, 85%, 55%, ${p.opacity})`;
      } else {
        // Серебристо-белые частицы для темной темы
        ctx.fillStyle = `rgba(220, 230, 255, ${p.opacity})`;
      }
      
      // Рисуем частицу с небольшим поворотом как у листа
      ctx.save();
      ctx.translate(p.x + swayX, p.y);
      ctx.rotate(Math.sin(time * 0.5 + p.x * 0.01) * 0.1);
      
      // Рисуем овальную частицу (как лист)
      ctx.beginPath();
      ctx.ellipse(0, 0, p.r * 1.2, p.r, 0, 0, Math.PI * 2);
      ctx.fill();
      
      // Добавляем небольшое свечение для светлой темы
      if (light) {
        ctx.beginPath();
        ctx.ellipse(0, 0, p.r * 2, p.r * 1.5, 0, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${Math.sin(time + p.x * 0.001) * 10 + 10}, 85%, 65%, 0.15)`;
        ctx.fill();
      }
      
      ctx.restore();
    });
    
    animationId = requestAnimationFrame(draw);
  }
  
  // Оптимизация: останавливаем анимацию когда страница не видна
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      cancelAnimationFrame(animationId);
    } else {
      if (!animationId) draw();
    }
  });
  
  // Запускаем
  resize();
  draw();
}