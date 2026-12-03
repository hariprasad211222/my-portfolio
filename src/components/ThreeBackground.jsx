import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { usePortfolio } from '../context/PortfolioContext';
import { THEME_COLORS } from '../data/portfolioData';

export default function ThreeBackground() {
    const canvasRef = useRef(null);
    const { theme, threeConfig } = usePortfolio();
    const configRef = useRef(threeConfig);
    const themeRef = useRef(theme);
    const pulseEnergyRef = useRef(0);

    configRef.current = threeConfig;
    themeRef.current = theme;

    useEffect(() => {
        pulseEnergyRef.current = 1.0;
    }, [threeConfig.pulseCount]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
        camera.position.z = 28;

        const renderer = new THREE.WebGLRenderer({
            canvas,
            alpha: true,
            antialias: true,
            powerPreference: 'high-performance',
        });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

        const count = 2600;
        const geometry = new THREE.BufferGeometry();
        const positions = new Float32Array(count * 3);
        const torusPositions = new Float32Array(count * 3);
        const terrainPositions = new Float32Array(count * 3);
        const polyPositions = new Float32Array(count * 3);

        // 1. Torus Knot
        const p = 2;
        const q = 3;
        const radius = 9;
        const tube = 3.2;
        for (let i = 0; i < count; i++) {
            const u = Math.random() * Math.PI * 2;
            const v = Math.random() * Math.PI * 2;
            const quOverP = (q / p) * u;
            const r = radius * (2 + Math.sin(quOverP)) * 0.5;
            const x = (r + tube * Math.cos(v)) * Math.cos(u) + (Math.random() - 0.5) * 0.7;
            const y = (r + tube * Math.cos(v)) * Math.sin(u) + (Math.random() - 0.5) * 0.7;
            const z = tube * Math.sin(v) + Math.cos(quOverP) * 3 + (Math.random() - 0.5) * 0.7;

            torusPositions[i * 3] = x;
            torusPositions[i * 3 + 1] = y;
            torusPositions[i * 3 + 2] = z;
            positions[i * 3] = x;
            positions[i * 3 + 1] = y;
            positions[i * 3 + 2] = z;

            // 2. Cyber Terrain Grid Wave
            const gridSide = Math.ceil(Math.sqrt(count));
            const gx = (i % gridSide) - gridSide / 2;
            const gz = Math.floor(i / gridSide) - gridSide / 2;
            const tx = gx * 0.85;
            const tz = gz * 0.85;
            const ty = Math.sin(tx * 0.25) * 2.5 + Math.cos(tz * 0.25) * 2.5 - 4;
            terrainPositions[i * 3] = tx;
            terrainPositions[i * 3 + 1] = ty;
            terrainPositions[i * 3 + 2] = tz;

            // 3. Orbital Polyhedron Sphere Cloud
            const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
            const theta = Math.PI * (1 + Math.sqrt(5)) * i;
            const shellR = i % 5 === 0 ? 15.5 : 10.5;
            polyPositions[i * 3] = shellR * Math.sin(phi) * Math.cos(theta);
            polyPositions[i * 3 + 1] = shellR * Math.sin(phi) * Math.sin(theta);
            polyPositions[i * 3 + 2] = shellR * Math.cos(phi);
        }

        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

        // Particle glow texture
        const sprite = document.createElement('canvas');
        sprite.width = 64;
        sprite.height = 64;
        const ctx = sprite.getContext('2d');
        const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
        grad.addColorStop(0, 'rgba(255,255,255,1)');
        grad.addColorStop(0.3, 'rgba(255,255,255,0.7)');
        grad.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(32, 32, 32, 0, Math.PI * 2);
        ctx.fill();
        const texture = new THREE.CanvasTexture(sprite);

        const material = new THREE.PointsMaterial({
            size: 0.4,
            map: texture,
            transparent: true,
            opacity: 0.78,
            color: THEME_COLORS[themeRef.current]?.primary || 0xe11d48,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
        });

        const particles = new THREE.Points(geometry, material);
        scene.add(particles);

        // Wireframe Core Mesh
        const wireGeo = new THREE.IcosahedronGeometry(7.2, 1);
        const wireMat = new THREE.MeshBasicMaterial({
            color: THEME_COLORS[themeRef.current]?.secondary || 0x38bdf8,
            wireframe: true,
            transparent: true,
            opacity: 0.16,
        });
        const wireMesh = new THREE.Mesh(wireGeo, wireMat);
        scene.add(wireMesh);

        let mouseX = 0;
        let mouseY = 0;
        let targetX = 0;
        let targetY = 0;
        let simTime = 0;
        let lastTime = performance.now();
        let rafId = 0;

        const onMove = (e) => {
            mouseX = (e.clientX / window.innerWidth) * 2 - 1;
            mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
        };

        const onResize = () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        };

        window.addEventListener('mousemove', onMove);
        window.addEventListener('resize', onResize);

        const animate = (now) => {
            rafId = requestAnimationFrame(animate);
            const dt = Math.min((now - lastTime) / 1000, 0.05);
            lastTime = now;

            const cfg = configRef.current;
            const palette = THEME_COLORS[themeRef.current] || THEME_COLORS.crimson;
            material.color.setHex(palette.primary);
            wireMat.color.setHex(palette.secondary);
            wireMesh.visible = cfg.wireframe;

            simTime += dt * cfg.speed;
            pulseEnergyRef.current = Math.max(0, pulseEnergyRef.current - dt * 1.4);

            const targetArr =
                cfg.shape === 'terrain'
                    ? terrainPositions
                    : cfg.shape === 'polyhedron'
                    ? polyPositions
                    : torusPositions;

            const posAttr = geometry.getAttribute('position');
            const arr = posAttr.array;
            const pulseBoost = 1 + pulseEnergyRef.current * 0.28;

            for (let i = 0; i < count * 3; i += 3) {
                const wave =
                    cfg.shape === 'terrain'
                        ? Math.sin(targetArr[i] * 0.22 + simTime * 1.8) * 1.4
                        : 0;
                arr[i] += (targetArr[i] * pulseBoost - arr[i]) * 0.07;
                arr[i + 1] += ((targetArr[i + 1] + wave) * pulseBoost - arr[i + 1]) * 0.07;
                arr[i + 2] += (targetArr[i + 2] * pulseBoost - arr[i + 2]) * 0.07;
            }
            posAttr.needsUpdate = true;

            targetX += (mouseX - targetX) * 0.05;
            targetY += (mouseY - targetY) * 0.05;

            if (cfg.shape === 'terrain') {
                particles.rotation.x = 0.42 + targetY * 0.2;
                particles.rotation.y = simTime * 0.08 + targetX * 0.35;
            } else {
                particles.rotation.x = simTime * 0.14 + targetY * 0.45;
                particles.rotation.y = simTime * 0.18 + targetX * 0.65;
            }

            wireMesh.rotation.x = -simTime * 0.22 + targetY * 0.3;
            wireMesh.rotation.y = simTime * 0.28 + targetX * 0.4;
            const s = 1 + pulseEnergyRef.current * 0.25;
            wireMesh.scale.set(s, s, s);

            const scrollNorm = (window.scrollY || 0) * 0.0007;
            particles.position.z = Math.sin(scrollNorm) * 5;

            renderer.render(scene, camera);
        };

        rafId = requestAnimationFrame(animate);

        return () => {
            cancelAnimationFrame(rafId);
            window.removeEventListener('mousemove', onMove);
            window.removeEventListener('resize', onResize);
            geometry.dispose();
            wireGeo.dispose();
            material.dispose();
            wireMat.dispose();
            texture.dispose();
            renderer.dispose();
        };
    }, []);

    return <canvas ref={canvasRef} className="webgl-canvas" aria-hidden="true" />;
}
