"use client";

import { useEffect, useRef } from "react";

/**
 * Subtle interactive Three.js backdrop for the hero: two rotating shells of
 * points (blue + violet) that lean toward the mouse. Loaded lazily, paused
 * when off-screen or the tab is hidden, and skipped entirely for users who
 * prefer reduced motion.
 */
export function Hero3D() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    let disposed = false;
    let raf = 0;
    let renderer = null;
    let canvas = null;
    let visible = true;
    let pointer = { x: 0, y: 0 };
    let tilt = { x: 0, y: 0 };

    const fibonacciSphere = (count, radius) => {
      const positions = new Float32Array(count * 3);
      const golden = Math.PI * (3 - Math.sqrt(5));
      for (let i = 0; i < count; i += 1) {
        const y = 1 - (i / Math.max(1, count - 1)) * 2;
        const ring = Math.sqrt(Math.max(0, 1 - y * y));
        const theta = golden * i;
        positions[i * 3] = Math.cos(theta) * ring * radius;
        positions[i * 3 + 1] = y * radius;
        positions[i * 3 + 2] = Math.sin(theta) * ring * radius;
      }
      return positions;
    };

    const onPointerMove = (event) => {
      pointer.x = (event.clientX / window.innerWidth - 0.5) * 2;
      pointer.y = (event.clientY / window.innerHeight - 0.5) * 2;
    };

    const observer = new IntersectionObserver(
      ([entry]) => { visible = entry.isIntersecting; },
      { threshold: 0 }
    );
    observer.observe(container);

    (async () => {
      const THREE = await import("three");
      if (disposed || !container.isConnected) return;

      const isSmall = window.innerWidth < 768;
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
      camera.position.z = 6.2;

      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: !isSmall, powerPreference: "high-performance" });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isSmall ? 1.5 : 2));
      canvas = renderer.domElement;
      canvas.style.display = "block";
      container.appendChild(canvas);

      const group = new THREE.Group();
      scene.add(group);

      const makeShell = (count, radius, color, size, opacity) => {
        const geometry = new THREE.BufferGeometry();
        geometry.setAttribute("position", new THREE.BufferAttribute(fibonacciSphere(count, radius), 3));
        const material = new THREE.PointsMaterial({
          color,
          size,
          transparent: true,
          opacity,
          sizeAttenuation: true,
          depthWrite: false,
        });
        const points = new THREE.Points(geometry, material);
        group.add(points);
        return points;
      };

      const outer = makeShell(isSmall ? 700 : 1500, 2.35, 0x2f6bff, 0.05, 0.9);
      const inner = makeShell(isSmall ? 350 : 750, 1.45, 0x8b5cf6, 0.065, 0.65);
      group.position.x = isSmall ? 0 : 1.9;

      // Small wireframe shapes floating near the portrait / stack area
      const wireIcosa = new THREE.Mesh(
        new THREE.IcosahedronGeometry(0.72, 0),
        new THREE.MeshBasicMaterial({ color: 0x2f6bff, wireframe: true, transparent: true, opacity: 0.55 })
      );
      wireIcosa.position.set(-2.3, -1.25, 0);
      group.add(wireIcosa);

      const wireTorus = new THREE.Mesh(
        new THREE.TorusGeometry(0.45, 0.12, 8, 24),
        new THREE.MeshBasicMaterial({ color: 0x8b5cf6, wireframe: true, transparent: true, opacity: 0.6 })
      );
      wireTorus.position.set(2.55, 1.35, -0.4);
      group.add(wireTorus);

      const resize = () => {
        const width = container.clientWidth || 1;
        const height = container.clientHeight || 1;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height);
        group.position.x = width < 768 ? 0 : 1.9;
      };
      resize();
      window.addEventListener("resize", resize);
      window.addEventListener("pointermove", onPointerMove, { passive: true });

      const clock = new THREE.Clock();
      const animate = () => {
        raf = requestAnimationFrame(animate);
        if (!visible || document.hidden) return;
        const elapsed = clock.getElapsedTime();
        outer.rotation.y = elapsed * 0.045;
        outer.rotation.x = Math.sin(elapsed * 0.12) * 0.08;
        inner.rotation.y = -elapsed * 0.07;
        wireIcosa.rotation.x = elapsed * 0.3;
        wireIcosa.rotation.y = elapsed * 0.22;
        wireIcosa.position.y = -1.25 + Math.sin(elapsed * 0.9) * 0.16;
        wireTorus.rotation.x = elapsed * 0.25;
        wireTorus.rotation.z = elapsed * 0.18;
        wireTorus.position.y = 1.35 + Math.cos(elapsed * 0.8) * 0.14;
        tilt.x += (pointer.y * 0.16 - tilt.x) * 0.04;
        tilt.y += (pointer.x * 0.22 - tilt.y) * 0.04;
        group.rotation.x = tilt.x;
        group.rotation.y = tilt.y;
        renderer.render(scene, camera);
      };
      animate();

      cleanupScene = () => {
        window.removeEventListener("resize", resize);
        window.removeEventListener("pointermove", onPointerMove);
        cancelAnimationFrame(raf);
        scene.traverse((object) => {
          if (object.geometry) object.geometry.dispose();
          if (object.material) {
            (Array.isArray(object.material) ? object.material : [object.material]).forEach((m) => m.dispose());
          }
        });
        renderer.dispose();
        if (canvas && canvas.parentNode === container) container.removeChild(canvas);
      };
    })().catch(() => { /* WebGL unavailable — hero simply renders without the canvas */ });

    let cleanupScene = () => {};
    return () => {
      disposed = true;
      observer.disconnect();
      cleanupScene();
    };
  }, []);

  return <div className="hero-3d" ref={containerRef} aria-hidden="true" />;
}
