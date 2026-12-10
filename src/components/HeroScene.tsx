import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

interface HeroSceneProps {
  isSoftwareGl: boolean;
  reducedMotion: boolean;
  onContextLost?: () => void;
}

const _targetLook = new THREE.Vector3(0, 0.25, 0);

function EnvironmentSetup() {
  const { gl, scene } = useThree();

  useEffect(() => {
    const pmremGenerator = new THREE.PMREMGenerator(gl);
    const envScene = new RoomEnvironment();
    const renderTarget = pmremGenerator.fromScene(envScene, 0.04);
    scene.environment = renderTarget.texture;
    scene.background = new THREE.Color('#09090D');
    scene.fog = new THREE.FogExp2('#09090D', 0.052);

    return () => {
      scene.environment = null;
      renderTarget.dispose();
      pmremGenerator.dispose();
    };
  }, [gl, scene]);

  return null;
}

function createSoftParticleTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    gradient.addColorStop(0, 'rgba(244, 242, 248, 1)');
    gradient.addColorStop(0.32, 'rgba(214, 200, 255, 0.55)');
    gradient.addColorStop(1, 'rgba(9, 9, 13, 0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 64, 64);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function createVolumetricBeamMaterial(hexColor: string, maxOpacity: number) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color(hexColor) },
      uOpacity: { value: maxOpacity },
    },
    vertexShader: `
      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewPos;
      void main() {
        vUv = uv;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        vViewPos = -mvPosition.xyz;
        vNormalView = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: `
      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewPos;
      uniform vec3 uColor;
      uniform float uOpacity;
      void main() {
        vec3 viewDir = normalize(vViewPos);
        float edgeFade = pow(abs(dot(vNormalView, viewDir)), 1.75);
        float verticalFade = smoothstep(0.0, 0.35, vUv.y) * smoothstep(1.0, 0.72, vUv.y);
        float alpha = edgeFade * verticalFade * uOpacity;
        gl_FragColor = vec4(uColor, alpha);
      }
    `,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
  });
}

function SculpturalInstallation({
  isSoftwareGl,
  reducedMotion,
}: {
  isSoftwareGl: boolean;
  reducedMotion: boolean;
}) {
  const { size } = useThree();
  const isDesktopWide = size.width >= 1024;
  const isMobile = size.width < 640;

  const rootRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Group>(null);
  const midGimbalRef = useRef<THREE.Mesh>(null);
  const innerArcRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const finInstancedRef = useRef<THREE.InstancedMesh>(null);
  const spotLeftRef = useRef<THREE.SpotLight>(null);
  const spotRightRef = useRef<THREE.SpotLight>(null);
  const beamLeftPivotRef = useRef<THREE.Group>(null);
  const beamRightPivotRef = useRef<THREE.Group>(null);
  const particlesRef = useRef<THREE.Points>(null);

  const finCount = 32;

  const beamConeGeo = useMemo(() => {
    const geo = new THREE.ConeGeometry(2.35, 9.2, 32, 1, true);
    // Shift geometry down so apex sits cleanly at the pivot origin (0,0,0)
    geo.translate(0, -4.6, 0);
    return geo;
  }, []);

  const violetBeamMat = useMemo(
    () => createVolumetricBeamMaterial('#7228F5', 0.14),
    []
  );
  const orangeBeamMat = useMemo(
    () => createVolumetricBeamMaterial('#FF593D', 0.09),
    []
  );

  const particleData = useMemo(() => {
    const count = 220;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const violet = new THREE.Color('#7228F5');
    const lilac = new THREE.Color('#D6C8FF');
    const orange = new THREE.Color('#FF593D');

    for (let i = 0; i < count; i++) {
      const radius = 2.2 + Math.random() * 8.2;
      const theta = Math.random() * Math.PI * 2;
      positions[i * 3] = Math.cos(theta) * radius;
      positions[i * 3 + 1] = (Math.random() - 0.35) * 6.5;
      positions[i * 3 + 2] = Math.sin(theta) * radius - 1.5;

      const c = i % 10 === 0 ? orange : i % 3 === 0 ? violet : lilac;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    return geo;
  }, []);

  const particleTexture = useMemo(() => createSoftParticleTexture(), []);

  useEffect(() => {
    return () => {
      beamConeGeo.dispose();
      violetBeamMat.dispose();
      orangeBeamMat.dispose();
      particleData.dispose();
      particleTexture.dispose();
    };
  }, [beamConeGeo, violetBeamMat, orangeBeamMat, particleData, particleTexture]);

  useEffect(() => {
    const instanced = finInstancedRef.current;
    if (!instanced) return;
    const dummy = new THREE.Object3D();
    const radius = 2.38;
    for (let i = 0; i < finCount; i++) {
      const angle = (i / finCount) * Math.PI * 2;
      dummy.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, 0);
      dummy.rotation.set(0, 0, angle);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      instanced.setMatrixAt(i, dummy.matrix);
    }
    instanced.instanceMatrix.needsUpdate = true;
    instanced.computeBoundingSphere();
  }, []);

  // Responsive sculpture focal offset: clear of bottom-left typography on desktop & portrait
  const baseSculptureX = isDesktopWide ? 1.45 : 0;
  const baseSculptureY = isDesktopWide ? 0.36 : isMobile ? 0.95 : 0.68;
  const baseSculptureScale = isMobile ? 0.78 : isDesktopWide ? 1.02 : 0.88;

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const dt = Math.min(delta, 0.05);

    if (!reducedMotion) {
      const targetX = state.pointer.x * 0.85;
      const targetY = 0.6 + state.pointer.y * 0.38;
      state.camera.position.x = THREE.MathUtils.damp(state.camera.position.x, targetX, 3.0, dt);
      state.camera.position.y = THREE.MathUtils.damp(state.camera.position.y, targetY, 3.0, dt);
    }
    _targetLook.set(isDesktopWide ? 0.45 : 0, isMobile ? 0.45 : 0.2, 0);
    state.camera.lookAt(_targetLook);

    if (reducedMotion) return;

    if (rootRef.current) {
      rootRef.current.position.x = THREE.MathUtils.damp(
        rootRef.current.position.x,
        baseSculptureX,
        4,
        dt
      );
      rootRef.current.position.y =
        baseSculptureY + Math.sin(t * 0.65) * 0.09;
    }
    if (outerRingRef.current) {
      outerRingRef.current.rotation.y += dt * 0.14;
      outerRingRef.current.rotation.x = Math.sin(t * 0.35) * 0.1 + 0.28;
    }
    if (midGimbalRef.current) {
      midGimbalRef.current.rotation.y -= dt * 0.22;
      midGimbalRef.current.rotation.z = Math.cos(t * 0.45) * 0.35;
    }
    if (innerArcRef.current) {
      innerArcRef.current.rotation.z += dt * 0.18;
      innerArcRef.current.rotation.x = Math.PI / 2.3 + Math.sin(t * 0.4) * 0.12;
    }
    if (coreRef.current) {
      coreRef.current.rotation.y += dt * 0.28;
      coreRef.current.rotation.x += dt * 0.11;
    }
    if (spotLeftRef.current && beamLeftPivotRef.current) {
      const sweep = Math.sin(t * 0.5) * 1.3;
      spotLeftRef.current.target.position.set(baseSculptureX + sweep, -2.5, 0.2);
      spotLeftRef.current.target.updateMatrixWorld();
      beamLeftPivotRef.current.rotation.z = -0.34 + sweep * 0.14;
    }
    if (spotRightRef.current && beamRightPivotRef.current) {
      const sweep = Math.cos(t * 0.44) * 1.25;
      spotRightRef.current.target.position.set(baseSculptureX + sweep, -2.5, -0.3);
      spotRightRef.current.target.updateMatrixWorld();
      beamRightPivotRef.current.rotation.z = 0.34 + sweep * 0.12;
    }
    if (particlesRef.current) {
      particlesRef.current.rotation.y = t * 0.022;
    }
  });

  return (
    <>
      <hemisphereLight args={['#D6C8FF', '#09090D', 0.45]} />
      <directionalLight
        position={[6, 8, 5]}
        intensity={1.35}
        color="#F4F2F8"
        castShadow={!isSoftwareGl}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-bias={-0.0005}
        shadow-normalBias={0.02}
      />
      <pointLight
        position={[baseSculptureX - 3.6, 2, -2.5]}
        intensity={16}
        distance={14}
        decay={2}
        color="#7228F5"
      />
      <pointLight
        position={[baseSculptureX + 3.2, -0.6, 2.6]}
        intensity={8}
        distance={11}
        decay={2}
        color="#FF593D"
      />

      {/* Overhead Festival Spotlights + Pivoted Soft Volumetric Cones */}
      <spotLight
        ref={spotLeftRef}
        position={[baseSculptureX - 4.4, 5.4, -1.2]}
        angle={0.34}
        penumbra={0.85}
        intensity={52}
        distance={22}
        decay={2}
        color="#7228F5"
      />
      <group
        ref={beamLeftPivotRef}
        position={[baseSculptureX - 4.4, 5.4, -1.2]}
        rotation={[0, 0, -0.34]}
      >
        <mesh geometry={beamConeGeo} material={violetBeamMat} />
      </group>

      <spotLight
        ref={spotRightRef}
        position={[baseSculptureX + 4.4, 5.2, -1.6]}
        angle={0.28}
        penumbra={0.85}
        intensity={32}
        distance={22}
        decay={2}
        color="#FF593D"
      />
      <group
        ref={beamRightPivotRef}
        position={[baseSculptureX + 4.4, 5.2, -1.6]}
        rotation={[0, 0, 0.34]}
      >
        <mesh geometry={beamConeGeo} material={orangeBeamMat} scale={[0.78, 0.96, 0.78]} />
      </group>

      {/* Monumental Suspended Sculptural Installation */}
      <group
        ref={rootRef}
        position={[baseSculptureX, baseSculptureY, 0]}
        scale={baseSculptureScale}
      >
        {/* Architectural Canopy Truss Bar + Tension Suspension Rods */}
        <mesh position={[0, 4.9, -0.3]}>
          <boxGeometry args={[4.4, 0.08, 0.16]} />
          <meshStandardMaterial color="#181722" metalness={0.9} roughness={0.28} />
        </mesh>
        {[-1.75, 1.75].map((xPos, idx) => (
          <mesh key={idx} position={[xPos, 3.3, -0.3]}>
            <cylinderGeometry args={[0.012, 0.012, 5.2, 8]} />
            <meshStandardMaterial color="#D6C8FF" metalness={0.92} roughness={0.22} />
          </mesh>
        ))}

        {/* Primary Outer Architectural Titanium Ring + Fin Array + Secondary Collar */}
        <group ref={outerRingRef} rotation={[0.28, 0.25, 0]}>
          <mesh castShadow={!isSoftwareGl} receiveShadow={!isSoftwareGl}>
            <torusGeometry args={[2.38, 0.12, 24, 96]} />
            <meshPhysicalMaterial
              color="#22212D"
              metalness={0.94}
              roughness={0.18}
              clearcoat={0.75}
              clearcoatRoughness={0.14}
            />
          </mesh>

          <mesh position={[0, 0, 0.08]}>
            <torusGeometry args={[2.5, 0.032, 16, 96]} />
            <meshStandardMaterial color="#D6C8FF" metalness={0.92} roughness={0.2} />
          </mesh>

          {/* Controlled Voltage Orange Inner Filament Ring */}
          <mesh>
            <torusGeometry args={[2.22, 0.018, 12, 96]} />
            <meshStandardMaterial
              color="#FF593D"
              emissive="#FF593D"
              emissiveIntensity={2.3}
              roughness={0.3}
            />
          </mesh>

          {/* Instanced Structural Metallic Fins */}
          <instancedMesh ref={finInstancedRef} args={[undefined, undefined, finCount]}>
            <boxGeometry args={[0.32, 0.035, 0.24]} />
            <meshStandardMaterial color="#D6C8FF" metalness={0.92} roughness={0.22} />
          </instancedMesh>
        </group>

        {/* Counter-Rotating Mid Gimbal Elliptic Ring */}
        <mesh ref={midGimbalRef} rotation={[-0.45, 0.6, 0.2]} castShadow={!isSoftwareGl}>
          <torusGeometry args={[1.66, 0.055, 20, 84]} />
          <meshPhysicalMaterial
            color="#D6C8FF"
            metalness={0.9}
            roughness={0.15}
            clearcoat={0.9}
          />
        </mesh>

        {/* Inner Electric Violet Energy Halo */}
        <mesh ref={innerArcRef} rotation={[Math.PI / 2.3, 0.2, 0]}>
          <torusGeometry args={[1.18, 0.02, 12, 72]} />
          <meshStandardMaterial
            color="#7228F5"
            emissive="#7228F5"
            emissiveIntensity={2.8}
            roughness={0.2}
          />
        </mesh>

        {/* Translucent Refractive Polyhedral Core */}
        <mesh ref={coreRef} castShadow={!isSoftwareGl}>
          <octahedronGeometry args={[0.84, 0]} />
          <meshPhysicalMaterial
            color="#D6C8FF"
            metalness={0.08}
            roughness={0.05}
            transmission={isSoftwareGl ? 0 : 0.92}
            transparent
            opacity={isSoftwareGl ? 0.42 : 1}
            ior={1.76}
            thickness={1.4}
            attenuationColor="#7228F5"
            attenuationDistance={1.5}
            iridescence={0.7}
            clearcoat={1.0}
            clearcoatRoughness={0.06}
          />
        </mesh>
      </group>

      {/* Architectural Stage Ground Plane & Concentric Grid */}
      <group position={[baseSculptureX, -2.55, 0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow={!isSoftwareGl}>
          <circleGeometry args={[32, 64]} />
          <meshStandardMaterial color="#09090D" metalness={0.74} roughness={0.26} />
        </mesh>

        {/* Raised Stage Monolith Plinth */}
        <mesh position={[0, 0.05, 0]} receiveShadow={!isSoftwareGl}>
          <cylinderGeometry args={[3.4, 3.7, 0.1, 64]} />
          <meshStandardMaterial color="#14131c" metalness={0.86} roughness={0.24} />
        </mesh>

        {/* Concentric Stage Light Rings with polygonOffset */}
        <mesh position={[0, 0.11, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[3.35, 3.41, 72]} />
          <meshBasicMaterial
            color="#7228F5"
            transparent
            opacity={0.78}
            polygonOffset
            polygonOffsetFactor={-1}
            polygonOffsetUnits={-1}
          />
        </mesh>
        <mesh position={[0, 0.115, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[2.1, 2.13, 64]} />
          <meshBasicMaterial
            color="#FF593D"
            transparent
            opacity={0.42}
            polygonOffset
            polygonOffsetFactor={-2}
            polygonOffsetUnits={-2}
          />
        </mesh>
      </group>

      {/* Floating Atmospheric Particles */}
      <points ref={particlesRef} geometry={particleData}>
        <pointsMaterial
          size={0.09}
          map={particleTexture}
          vertexColors
          transparent
          opacity={0.72}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          sizeAttenuation
        />
      </points>
    </>
  );
}

export default function HeroScene({
  isSoftwareGl,
  reducedMotion,
  onContextLost,
}: HeroSceneProps) {
  const cleanupRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    return () => {
      cleanupRef.current?.();
    };
  }, []);

  return (
    <Canvas
      dpr={isSoftwareGl ? 1 : [1, 2]}
      shadows={!isSoftwareGl}
      camera={{ position: [0, 0.6, 7.6], fov: 44, near: 0.1, far: 80 }}
      gl={{
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.12,
      }}
      onCreated={({ gl }) => {
        gl.outputColorSpace = THREE.SRGBColorSpace;
        const canvas = gl.domElement;
        const handleLost = (e: Event) => {
          e.preventDefault();
          onContextLost?.();
        };
        canvas.addEventListener('webglcontextlost', handleLost);
        cleanupRef.current = () => {
          canvas.removeEventListener('webglcontextlost', handleLost);
        };
      }}
      className="h-full w-full"
    >
      <EnvironmentSetup />
      <SculpturalInstallation isSoftwareGl={isSoftwareGl} reducedMotion={reducedMotion} />
    </Canvas>
  );
}
