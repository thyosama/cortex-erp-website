'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface FloatingLinesProps {
  enabledWaves?: string[];
  lineCount?: number | number[];
  lineDistance?: number | number[];
  bendRadius?: number;
  bendStrength?: number;
  interactive?: boolean;
  parallax?: boolean;
}

export default function FloatingLines({
  enabledWaves = ["top", "middle", "bottom"],
  lineCount = 5,
  lineDistance = 5,
  bendRadius = 5,
  bendStrength = -0.5,
  interactive = true,
  parallax = true,
}: FloatingLinesProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const linesRef = useRef<THREE.Line[]>([]);
  const mouseRef = useRef({ x: 0, y: 0 });
  const frameIdRef = useRef<number>();

  useEffect(() => {
    if (!containerRef.current) return;

    // Setup
    const container = containerRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;

    // Scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0b1220); // night-900
    sceneRef.current = scene;

    // Camera
    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
    camera.position.z = 30;
    cameraRef.current = camera;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Create lines
    const lines: THREE.Line[] = [];
    const getLineCount = (index: number) => {
      return Array.isArray(lineCount) ? lineCount[index] || 5 : lineCount;
    };
    const getLineDistance = (index: number) => {
      return Array.isArray(lineDistance) ? lineDistance[index] || 5 : lineDistance;
    };

    enabledWaves.forEach((wave, waveIndex) => {
      const count = getLineCount(waveIndex);
      const distance = getLineDistance(waveIndex);
      const yOffset = wave === 'top' ? 10 : wave === 'middle' ? 0 : -10;

      for (let i = 0; i < count; i++) {
        const points: THREE.Vector3[] = [];
        const segments = 100;

        for (let j = 0; j <= segments; j++) {
          const x = (j / segments) * 60 - 30;
          const y = yOffset + (i - count / 2) * distance;
          const z = -10 + waveIndex * 5;
          points.push(new THREE.Vector3(x, y, z));
        }

        const geometry = new THREE.BufferGeometry().setFromPoints(points);
        const material = new THREE.LineBasicMaterial({
          color: 0x12a8ff,
          transparent: true,
          opacity: 0.3,
        });

        const line = new THREE.Line(geometry, material);
        lines.push(line);
        scene.add(line);
      }
    });

    linesRef.current = lines;

    // Mouse move handler
    const handleMouseMove = (event: MouseEvent) => {
      if (!interactive) return;
      mouseRef.current = {
        x: (event.clientX / width) * 2 - 1,
        y: -(event.clientY / height) * 2 + 1,
      };
    };

    // Animation
    const animate = () => {
      frameIdRef.current = requestAnimationFrame(animate);

      const time = Date.now() * 0.0005;

      lines.forEach((line, lineIndex) => {
        const geometry = line.geometry as THREE.BufferGeometry;
        const positions = geometry.attributes.position;

        for (let i = 0; i < positions.count; i++) {
          const x = positions.getX(i);
          const originalY = positions.getY(i);
          
          // Wave animation
          let y = originalY + Math.sin(x * 0.5 + time + lineIndex * 0.5) * bendRadius * Math.abs(bendStrength);
          
          // Interactive bend
          if (interactive) {
            const distanceToMouse = Math.abs(x / 30 - (mouseRef.current.x + 1) / 2);
            const influence = Math.max(0, 1 - distanceToMouse * 2);
            y += mouseRef.current.y * influence * 5;
          }

          positions.setY(i, y);
        }

        geometry.attributes.position.needsUpdate = true;

        // Parallax effect
        if (parallax) {
          line.position.x = mouseRef.current.x * (lineIndex % 3) * 0.5;
          line.position.y = mouseRef.current.y * (lineIndex % 3) * 0.5;
        }
      });

      renderer.render(scene, camera);
    };

    // Handle resize
    const handleResize = () => {
      if (!containerRef.current || !camera || !renderer) return;
      const newWidth = containerRef.current.clientWidth;
      const newHeight = containerRef.current.clientHeight;
      
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', handleResize);
    animate();

    // Cleanup
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      
      if (frameIdRef.current) {
        cancelAnimationFrame(frameIdRef.current);
      }
      
      lines.forEach(line => {
        line.geometry.dispose();
        (line.material as THREE.Material).dispose();
      });
      
      if (renderer) {
        renderer.dispose();
        container.removeChild(renderer.domElement);
      }
    };
  }, [enabledWaves, lineCount, lineDistance, bendRadius, bendStrength, interactive, parallax]);

  return <div ref={containerRef} style={{ width: '100%', height: '100%', position: 'absolute', inset: 0 }} />;
}
