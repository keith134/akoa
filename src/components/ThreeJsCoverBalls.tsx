import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const ThreeJsCoverBalls: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let animationFrameId: number;

    const width = container.clientWidth || 400;
    const height = container.clientHeight || 400;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 15;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    container.appendChild(renderer.domElement);

    const balls: THREE.Mesh[] = [];
    const colors = [0xd8573c, 0x3f74ad, 0x4c9171]; // Red, Blue, Green
    const ballCount = 15;

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0xffffff, 1.2);
    pointLight.position.set(10, 10, 10);
    scene.add(pointLight);

    const dirLight = new THREE.DirectionalLight(0xffe2ac, 0.8);
    dirLight.position.set(-5, 5, 5);
    scene.add(dirLight);

    // Create Balls in a bounding box
    const geometry = new THREE.SphereGeometry(1, 32, 32);

    for (let i = 0; i < ballCount; i++) {
      const material = new THREE.MeshPhongMaterial({
        color: colors[i % 3],
        shininess: 100,
        specular: 0x666666,
      });
      const sphere = new THREE.Mesh(geometry, material);

      sphere.position.x = (Math.random() - 0.5) * 8;
      sphere.position.y = (Math.random() - 0.5) * 6;
      sphere.position.z = (Math.random() - 0.5) * 4;

      sphere.userData.vel = new THREE.Vector3(
        (Math.random() - 0.5) * 0.03,
        (Math.random() - 0.5) * 0.03,
        (Math.random() - 0.5) * 0.03
      );

      scene.add(sphere);
      balls.push(sphere);
    }

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      balls.forEach((b) => {
        b.position.add(b.userData.vel);

        // Bounce within bounds
        if (Math.abs(b.position.x) > 5) b.userData.vel.x *= -1;
        if (Math.abs(b.position.y) > 4) b.userData.vel.y *= -1;
        if (Math.abs(b.position.z) > 3) b.userData.vel.z *= -1;

        b.rotation.x += 0.01;
        b.rotation.y += 0.01;
      });

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 400;
      const h = container.clientHeight || 400;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      geometry.dispose();
      balls.forEach((b) => {
        if (Array.isArray(b.material)) {
          b.material.forEach((m) => m.dispose());
        } else {
          b.material.dispose();
        }
      });
      renderer.dispose();
    };
  }, []);

  return (
    <div className="relative w-full h-[380px] max-w-[500px] mx-auto">
      <div ref={containerRef} className="w-full h-full bg-transparent" />
      <div className="font-mono-custom text-[11px] text-[#a5a195] -mt-8 relative z-20 text-center tracking-widest">
        15 TOTAL BALLS · INTERACTIVE PREVIEW
      </div>
    </div>
  );
};
