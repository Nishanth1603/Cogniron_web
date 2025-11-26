import React, { useEffect, useRef } from 'react';

const MeshGradient = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationId;
    let time = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const colors = [
      { r: 0, g: 200, b: 255 },   // Cyan
      { r: 138, g: 43, b: 226 },  // Violet
      { r: 0, g: 50, b: 150 }     // Deep Blue
    ];

    const blobs = [
      { x: 0.3, y: 0.3, radius: 0.4, color: 0, speedX: 0.0002, speedY: 0.0003 },
      { x: 0.7, y: 0.6, radius: 0.5, color: 1, speedX: -0.0003, speedY: 0.0002 },
      { x: 0.5, y: 0.8, radius: 0.35, color: 2, speedX: 0.0001, speedY: -0.0002 }
    ];

    const animate = () => {
      time += 1;

      // Clear with dark background
      ctx.fillStyle = '#020617';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Update and draw blobs
      blobs.forEach((blob, i) => {
        // Animate position
        blob.x += Math.sin(time * blob.speedX * 10 + i) * 0.001;
        blob.y += Math.cos(time * blob.speedY * 10 + i * 2) * 0.001;

        // Keep within bounds
        blob.x = Math.max(0.1, Math.min(0.9, blob.x));
        blob.y = Math.max(0.1, Math.min(0.9, blob.y));

        const x = blob.x * canvas.width;
        const y = blob.y * canvas.height;
        const radius = blob.radius * Math.max(canvas.width, canvas.height);

        const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
        const color = colors[blob.color];
        
        gradient.addColorStop(0, `rgba(${color.r}, ${color.g}, ${color.b}, 0.3)`);
        gradient.addColorStop(0.5, `rgba(${color.r}, ${color.g}, ${color.b}, 0.1)`);
        gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');

        ctx.globalCompositeOperation = 'screen';
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      });

      ctx.globalCompositeOperation = 'source-over';

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ opacity: 0.8 }}
    />
  );
};

export default MeshGradient;
