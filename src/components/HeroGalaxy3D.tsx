import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface HeroGalaxy3DProps {
  isDark: boolean;
}

const VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uSizeScale;
  attribute float aScale;
  attribute float aPhase;
  attribute vec3 aColor;
  varying vec3 vColor;
  varying float vTwinkle;

  void main() {
    vec4 modelPosition = modelMatrix * vec4(position, 1.0);
    vec4 viewPosition = viewMatrix * modelPosition;
    gl_Position = projectionMatrix * viewPosition;

    float twinkle = 0.85 + 0.15 * sin(uTime * 1.8 + aPhase);
    vTwinkle = twinkle;
    vColor = aColor;

    float pointSize = aScale * uSizeScale * uPixelRatio * twinkle;
    gl_PointSize = clamp(pointSize * (1.0 / max(-viewPosition.z, 0.5)), 1.2, 26.0);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  varying vec3 vColor;
  varying float vTwinkle;
  uniform float uOpacity;

  void main() {
    vec2 centered = gl_PointCoord - vec2(0.5);
    float dist = length(centered);
    if (dist > 0.5) discard;

    float core = exp(-dist * dist * 16.0);
    float halo = pow(clamp(1.0 - dist * 2.0, 0.0, 1.0), 2.2) * 0.6;
    float alpha = (core + halo) * uOpacity * vTwinkle;

    vec3 finalColor = mix(vColor, vec3(1.0), core * 0.5);
    gl_FragColor = vec4(finalColor, alpha);
  }
`;

function createRadialGlowTexture(
  stops: Array<[number, string]>,
  size = 256
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const gradient = ctx.createRadialGradient(
      size / 2,
      size / 2,
      0,
      size / 2,
      size / 2,
      size / 2
    );
    for (const [offset, color] of stops) {
      gradient.addColorStop(offset, color);
    }
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function seededRandom(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function gaussianRandom(rand: () => number): number {
  const u1 = Math.max(rand(), 1e-6);
  const u2 = rand();
  return Math.sqrt(-2.0 * Math.log(u1)) * Math.cos(2.0 * Math.PI * u2);
}

const PALETTE_DARK = {
  core: new THREE.Color('#FFF8FF'),
  inner: new THREE.Color('#D2BBFF'),
  mid: new THREE.Color('#7C3AED'),
  outer: new THREE.Color('#38BDF8'),
  opacity: 0.94,
  haloOpacity: 0.72,
  nebulaOpacity: 0.28,
  bgStarOpacity: 0.7,
  blending: THREE.AdditiveBlending,
};

const PALETTE_LIGHT = {
  core: new THREE.Color('#FFFFFF'),
  inner: new THREE.Color('#7C3AED'),
  mid: new THREE.Color('#5B21B6'),
  outer: new THREE.Color('#0284C7'),
  opacity: 0.85,
  haloOpacity: 0.45,
  nebulaOpacity: 0.16,
  bgStarOpacity: 0.35,
  blending: THREE.NormalBlending,
};

const _tempColor = new THREE.Color();

export function HeroGalaxy3D({ isDark }: HeroGalaxy3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const isDarkRef = useRef(isDark);
  const applyThemeRef = useRef<((dark: boolean) => void) | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    isDarkRef.current = isDark;
    if (applyThemeRef.current) {
      applyThemeRef.current(isDark);
    }
  }, [isDark]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const isSoftwareGl = (() => {
      try {
        const probeCanvas = document.createElement('canvas');
        const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const pixelRatio = isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(pixelRatio);
    renderer.setClearColor(0x000000, 0);

    const width = Math.max(container.clientWidth, 1);
    const height = Math.max(container.clientHeight, 1);
    renderer.setSize(width, height, false);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.domElement.setAttribute('aria-hidden', 'true');
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    // Position so the full tilted spiral galaxy fills the right-side backdrop dramatically
    camera.position.set(0, 6.2, 6.4);
    camera.lookAt(0, 0, 0);

    const galaxyGroup = new THREE.Group();
    galaxyGroup.rotation.x = 0.18;
    galaxyGroup.rotation.z = -0.08;
    scene.add(galaxyGroup);

    const diskSpinGroup = new THREE.Group();
    galaxyGroup.add(diskSpinGroup);

    const rand = seededRandom(42079);

    // 1) Primary 4-arm luminous logarithmic spiral galaxy matching Stitch aesthetic
    const armCount = 4;
    const diskCount = 26000;
    const maxRadius = 6.2;
    const spinFactor = 1.38;

    const diskPositions = new Float32Array(diskCount * 3);
    const diskColors = new Float32Array(diskCount * 3);
    const diskScales = new Float32Array(diskCount);
    const diskPhases = new Float32Array(diskCount);
    const diskRadii = new Float32Array(diskCount);

    for (let i = 0; i < diskCount; i++) {
      const i3 = i * 3;
      const radiusFactor = Math.pow(rand(), 1.45);
      const radius = 0.1 + radiusFactor * maxRadius;
      const armIndex = i % armCount;
      const armBaseAngle = (armIndex / armCount) * Math.PI * 2;
      const spiralAngle = radius * spinFactor;

      const radialSpread = 0.16 + radiusFactor * 0.72;
      const angularJitter = gaussianRandom(rand) * (0.3 + radiusFactor * 0.16);
      const angle = armBaseAngle + spiralAngle + angularJitter;

      const finalRadius = Math.max(0.08, radius + gaussianRandom(rand) * radialSpread * 0.38);

      diskPositions[i3] = Math.cos(angle) * finalRadius;
      diskPositions[i3 + 1] = gaussianRandom(rand) * (0.45 * Math.exp(-radiusFactor * 3.0) + 0.08);
      diskPositions[i3 + 2] = Math.sin(angle) * finalRadius;

      diskRadii[i] = Math.min(finalRadius / maxRadius, 1);
      diskScales[i] =
        (rand() < 0.065 ? 2.0 + rand() * 1.5 : 0.7 + rand() * 1.15) *
        (1.18 - radiusFactor * 0.32);
      diskPhases[i] = rand() * Math.PI * 2;
    }

    const diskGeometry = new THREE.BufferGeometry();
    diskGeometry.setAttribute('position', new THREE.BufferAttribute(diskPositions, 3));
    diskGeometry.setAttribute('aColor', new THREE.BufferAttribute(diskColors, 3));
    diskGeometry.setAttribute('aScale', new THREE.BufferAttribute(diskScales, 1));
    diskGeometry.setAttribute('aPhase', new THREE.BufferAttribute(diskPhases, 1));

    const diskMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: pixelRatio },
        uSizeScale: { value: 58.0 },
        uOpacity: { value: PALETTE_DARK.opacity },
      },
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    diskSpinGroup.add(new THREE.Points(diskGeometry, diskMaterial));

    // 2) Dense glowing galactic core bulge
    const coreCount = 3600;
    const corePositions = new Float32Array(coreCount * 3);
    const coreColors = new Float32Array(coreCount * 3);
    const coreScales = new Float32Array(coreCount);
    const corePhases = new Float32Array(coreCount);
    const coreRadii = new Float32Array(coreCount);

    for (let i = 0; i < coreCount; i++) {
      const i3 = i * 3;
      const r = Math.pow(rand(), 2.15) * 1.55;
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);

      corePositions[i3] = r * Math.sin(phi) * Math.cos(theta);
      corePositions[i3 + 1] = r * Math.cos(phi) * 0.38;
      corePositions[i3 + 2] = r * Math.sin(phi) * Math.sin(theta);

      coreRadii[i] = Math.min(r / 1.55, 1);
      coreScales[i] = 0.85 + rand() * 1.6;
      corePhases[i] = rand() * Math.PI * 2;
    }

    const coreGeometry = new THREE.BufferGeometry();
    coreGeometry.setAttribute('position', new THREE.BufferAttribute(corePositions, 3));
    coreGeometry.setAttribute('aColor', new THREE.BufferAttribute(coreColors, 3));
    coreGeometry.setAttribute('aScale', new THREE.BufferAttribute(coreScales, 1));
    coreGeometry.setAttribute('aPhase', new THREE.BufferAttribute(corePhases, 1));

    const coreMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: pixelRatio },
        uSizeScale: { value: 52.0 },
        uOpacity: { value: 0.95 },
      },
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    diskSpinGroup.add(new THREE.Points(coreGeometry, coreMaterial));

    // 3) Procedural soft core halo & spiral nebula veil
    const haloTexture = createRadialGlowTexture([
      [0.0, 'rgba(255, 250, 255, 1.0)'],
      [0.14, 'rgba(210, 187, 255, 0.88)'],
      [0.36, 'rgba(124, 58, 237, 0.38)'],
      [0.7, 'rgba(56, 189, 248, 0.1)'],
      [1.0, 'rgba(0, 0, 0, 0.0)'],
    ]);
    const haloMaterial = new THREE.SpriteMaterial({
      map: haloTexture,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      opacity: PALETTE_DARK.haloOpacity,
    });
    const haloSprite = new THREE.Sprite(haloMaterial);
    haloSprite.scale.set(4.6, 4.6, 1);
    galaxyGroup.add(haloSprite);

    const nebulaTexture = createRadialGlowTexture([
      [0.0, 'rgba(167, 139, 250, 0.7)'],
      [0.32, 'rgba(124, 58, 237, 0.35)'],
      [0.68, 'rgba(56, 189, 248, 0.14)'],
      [1.0, 'rgba(0, 0, 0, 0.0)'],
    ]);
    const nebulaGeometry = new THREE.PlaneGeometry(12.6, 12.6);
    const nebulaMaterial = new THREE.MeshBasicMaterial({
      map: nebulaTexture,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      opacity: PALETTE_DARK.nebulaOpacity,
      side: THREE.DoubleSide,
    });
    const nebulaPlane = new THREE.Mesh(nebulaGeometry, nebulaMaterial);
    nebulaPlane.rotation.x = -Math.PI / 2;
    diskSpinGroup.add(nebulaPlane);

    // 4) Soft distant stars surrounding the spiral
    const bgCount = 900;
    const bgPositions = new Float32Array(bgCount * 3);
    const bgColors = new Float32Array(bgCount * 3);
    const bgScales = new Float32Array(bgCount);
    const bgPhases = new Float32Array(bgCount);

    for (let i = 0; i < bgCount; i++) {
      const i3 = i * 3;
      const r = 8 + rand() * 12;
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);

      bgPositions[i3] = r * Math.sin(phi) * Math.cos(theta);
      bgPositions[i3 + 1] = r * Math.cos(phi);
      bgPositions[i3 + 2] = r * Math.sin(phi) * Math.sin(theta);

      bgScales[i] = 0.5 + rand() * 1.1;
      bgPhases[i] = rand() * Math.PI * 2;
    }

    const bgGeometry = new THREE.BufferGeometry();
    bgGeometry.setAttribute('position', new THREE.BufferAttribute(bgPositions, 3));
    bgGeometry.setAttribute('aColor', new THREE.BufferAttribute(bgColors, 3));
    bgGeometry.setAttribute('aScale', new THREE.BufferAttribute(bgScales, 1));
    bgGeometry.setAttribute('aPhase', new THREE.BufferAttribute(bgPhases, 1));

    const bgMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: pixelRatio },
        uSizeScale: { value: 42.0 },
        uOpacity: { value: PALETTE_DARK.bgStarOpacity },
      },
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const bgPoints = new THREE.Points(bgGeometry, bgMaterial);
    scene.add(bgPoints);

    const applyTheme = (dark: boolean) => {
      const p = dark ? PALETTE_DARK : PALETTE_LIGHT;

      const dColorAttr = diskGeometry.getAttribute('aColor') as THREE.BufferAttribute;
      for (let i = 0; i < diskCount; i++) {
        const t = diskRadii[i];
        if (t < 0.24) {
          _tempColor.copy(p.core).lerp(p.inner, t / 0.24);
        } else if (t < 0.62) {
          _tempColor.copy(p.inner).lerp(p.mid, (t - 0.24) / 0.38);
        } else {
          _tempColor.copy(p.mid).lerp(p.outer, (t - 0.62) / 0.38);
        }
        dColorAttr.setXYZ(i, _tempColor.r, _tempColor.g, _tempColor.b);
      }
      dColorAttr.needsUpdate = true;

      const cColorAttr = coreGeometry.getAttribute('aColor') as THREE.BufferAttribute;
      for (let i = 0; i < coreCount; i++) {
        const t = coreRadii[i];
        _tempColor.copy(p.core).lerp(p.inner, Math.pow(t, 0.85));
        cColorAttr.setXYZ(i, _tempColor.r, _tempColor.g, _tempColor.b);
      }
      cColorAttr.needsUpdate = true;

      const bColorAttr = bgGeometry.getAttribute('aColor') as THREE.BufferAttribute;
      for (let i = 0; i < bgCount; i++) {
        _tempColor.copy(p.inner).lerp(p.outer, (i % 3) * 0.5);
        bColorAttr.setXYZ(i, _tempColor.r, _tempColor.g, _tempColor.b);
      }
      bColorAttr.needsUpdate = true;

      diskMaterial.uniforms.uOpacity.value = p.opacity;
      diskMaterial.blending = p.blending;
      diskMaterial.needsUpdate = true;

      coreMaterial.uniforms.uOpacity.value = dark ? 0.95 : 0.85;
      coreMaterial.blending = p.blending;
      coreMaterial.needsUpdate = true;

      bgMaterial.uniforms.uOpacity.value = p.bgStarOpacity;
      bgMaterial.blending = p.blending;
      bgMaterial.needsUpdate = true;

      haloMaterial.opacity = p.haloOpacity;
      haloMaterial.blending = p.blending;
      haloMaterial.needsUpdate = true;

      nebulaMaterial.opacity = p.nebulaOpacity;
      nebulaMaterial.blending = p.blending;
      nebulaMaterial.needsUpdate = true;
    };

    applyThemeRef.current = applyTheme;
    applyTheme(isDarkRef.current);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Subtle pointer tilt on hero hover
    let targetTiltX = 0.18;
    let targetTiltZ = -0.08;

    const onPointerMove = (e: PointerEvent) => {
      const parent = container.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
      const ny = (e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;
      targetTiltX = 0.18 + ny * 0.18;
      targetTiltZ = -0.08 - nx * 0.12;
    };

    const onPointerLeave = () => {
      targetTiltX = 0.18;
      targetTiltZ = -0.08;
    };

    const hostSection = container.parentElement;
    hostSection?.addEventListener('pointermove', onPointerMove);
    hostSection?.addEventListener('pointerleave', onPointerLeave);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglFailed(true);
    };
    const onContextRestored = () => {
      setWebglFailed(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    const handleResize = () => {
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);
    handleResize();

    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();
    let elapsed = 0;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync?.(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      if (!sync) {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      gl.flush();
      const poll = () => {
        if (disposed) {
          gl.deleteSync(sync);
          return;
        }
        const state = gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      elapsed += delta;

      if (!prefersReducedMotion) {
        diskSpinGroup.rotation.y += delta * 0.09;
        bgPoints.rotation.y -= delta * 0.01;
      }

      galaxyGroup.rotation.x = THREE.MathUtils.damp(
        galaxyGroup.rotation.x,
        targetTiltX,
        3.5,
        delta
      );
      galaxyGroup.rotation.z = THREE.MathUtils.damp(
        galaxyGroup.rotation.z,
        targetTiltZ,
        3.5,
        delta
      );

      diskMaterial.uniforms.uTime.value = elapsed;
      coreMaterial.uniforms.uTime.value = elapsed;
      bgMaterial.uniforms.uTime.value = elapsed;

      renderer.render(scene, camera);

      if (prefersReducedMotion) return;
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      hostSection?.removeEventListener('pointermove', onPointerMove);
      hostSection?.removeEventListener('pointerleave', onPointerLeave);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);

      diskGeometry.dispose();
      diskMaterial.dispose();
      coreGeometry.dispose();
      coreMaterial.dispose();
      bgGeometry.dispose();
      bgMaterial.dispose();
      nebulaGeometry.dispose();
      nebulaMaterial.dispose();
      nebulaTexture.dispose();
      haloMaterial.dispose();
      haloTexture.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      applyThemeRef.current = null;
    };
  }, []);

  if (webglFailed) {
    return (
      <div
        aria-hidden="true"
        className="w-full h-full bg-[radial-gradient(circle_at_center,rgba(210,187,255,0.7)_0%,rgba(124,58,237,0.4)_35%,rgba(56,189,248,0.14)_65%,transparent_78%)]"
      />
    );
  }

  return <div ref={mountRef} className="w-full h-full pointer-events-none" />;
}
