import { useRef, useMemo, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars, useTexture, Float, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';

// Create realistic Saturn ring texture procedurally
function createSaturnRingTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 1; // 1D texture is enough for radial rings
    const ctx = canvas.getContext('2d')!;

    // Create gradient with high-detail ring bands - REALISTIC BEIGE/TAN
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, 0);

    // Inner edge (faint C Ring) - Dark/Reddish Brown
    gradient.addColorStop(0, 'rgba(0,0,0,0)');
    gradient.addColorStop(0.05, 'rgba(100, 80, 60, 0.4)');
    gradient.addColorStop(0.15, 'rgba(120, 100, 80, 0.5)');

    // B Ring (brightest and most complex) - Cream/Beige
    gradient.addColorStop(0.2, 'rgba(210, 190, 160, 0.95)');
    gradient.addColorStop(0.25, 'rgba(230, 210, 180, 1.0)');
    gradient.addColorStop(0.35, 'rgba(200, 180, 150, 0.9)');
    gradient.addColorStop(0.45, 'rgba(240, 220, 190, 1.0)');
    gradient.addColorStop(0.48, 'rgba(180, 160, 130, 0.85)');

    // Cassini Division - Dark Gap
    gradient.addColorStop(0.5, 'rgba(30, 20, 10, 0.1)');
    gradient.addColorStop(0.52, 'rgba(30, 20, 10, 0.1)');

    // A Ring (detailed bands) - Gold/Tan
    gradient.addColorStop(0.54, 'rgba(190, 170, 140, 0.85)');
    gradient.addColorStop(0.65, 'rgba(200, 180, 150, 0.9)');
    gradient.addColorStop(0.72, 'rgba(160, 140, 110, 0.75)');

    // Encke Gap
    gradient.addColorStop(0.74, 'rgba(50, 40, 30, 0.2)');
    gradient.addColorStop(0.75, 'rgba(50, 40, 30, 0.2)');

    // Outer A Ring and F Ring - Faint Tan
    gradient.addColorStop(0.8, 'rgba(150, 130, 100, 0.6)');
    gradient.addColorStop(0.9, 'rgba(120, 100, 80, 0.4)');
    gradient.addColorStop(0.95, 'rgba(100, 80, 60, 0.2)');
    gradient.addColorStop(1, 'rgba(0,0,0,0)');

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Add high-frequency noise for that "grainy/icy" planetary look
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imageData.data;
    for (let i = 0; i < data.length; i += 4) {
        const noise = (Math.random() - 0.5) * 15;
        data[i] = Math.max(0, Math.min(255, data[i] + noise));
        data[i + 1] = Math.max(0, Math.min(255, data[i + 1] + noise));
        data[i + 2] = Math.max(0, Math.min(255, data[i + 2] + noise));
    }
    ctx.putImageData(imageData, 0, 0);

    const texture = new THREE.CanvasTexture(canvas);
    texture.minFilter = THREE.LinearFilter;
    texture.magFilter = THREE.LinearFilter;
    texture.needsUpdate = true;
    return texture;
}

function RotatingPlanet({ color, textureUrl, ringTextureUrl, planetName }: { color: string; textureUrl?: string; ringTextureUrl?: string; planetName: string }) {
    const meshRef = useRef<THREE.Mesh>(null);
    const atmosphereRef = useRef<THREE.Mesh>(null);
    const ringRef = useRef<THREE.Mesh>(null);

    // Use local textures - fallback to a solid color if texture fails
    const fallbackTexture = '/textures/earth.jpg';

    // Load planet texture with error handling
    let texture;
    try {
        texture = useTexture(textureUrl || fallbackTexture);
    } catch (error) {
        console.error(`Failed to load texture for ${planetName}:`, error);
        texture = useTexture(fallbackTexture);
    }

    // Create procedural ring texture for Saturn
    const saturnRingTexture = useMemo(() => {
        if (planetName === 'Saturn') {
            return createSaturnRingTexture();
        }
        return null;
    }, [planetName]);

    useFrame((state, delta) => {
        if (meshRef.current) {
            meshRef.current.rotation.y += delta * 0.05;
        }
        if (atmosphereRef.current) {
            atmosphereRef.current.rotation.y += delta * 0.03;
        }
        // Rings rotate with planet but slower
        if (ringRef.current) {
            ringRef.current.rotation.z += delta * 0.02;
        }
    });

    return (
        <group>
            {/* The Planet Backbone */}
            <mesh ref={meshRef} castShadow receiveShadow>
                <sphereGeometry args={[2.2, 128, 128]} />
                <meshStandardMaterial
                    map={texture}
                    roughness={0.9}
                    metalness={0.1}
                    color="#ffffff"
                />
            </mesh>

            {/* Saturn Rings - NASA quality multi-layered fidelity */}
            {planetName === 'Saturn' && saturnRingTexture && (
                <group rotation={[Math.PI / 2.3, 0.1, 0]}>
                    {/* Top Layer - MAIN RING (Physics Based) */}
                    <mesh ref={ringRef} receiveShadow castShadow>
                        <ringGeometry args={[2.8, 5.8, 128]} />
                        <meshStandardMaterial
                            map={saturnRingTexture}
                            transparent={true}
                            opacity={0.95}
                            side={THREE.DoubleSide}
                            roughness={0.6}
                            metalness={0.1} // Low metalness for ice
                            alphaTest={0.01}
                            shadowSide={THREE.DoubleSide}
                        />
                    </mesh>

                    {/* Bottom Layer with tiny offset for 'substance' */}
                    <mesh position={[0, -0.015, 0]} receiveShadow castShadow>
                        <ringGeometry args={[2.8, 5.8, 128]} />
                        <meshStandardMaterial
                            map={saturnRingTexture}
                            transparent={true}
                            opacity={0.6}
                            side={THREE.DoubleSide}
                            roughness={0.8}
                            metalness={0}
                            shadowSide={THREE.DoubleSide}
                        />
                    </mesh>

                    {/* Faint Outer Ring Extension */}
                    <mesh>
                        <ringGeometry args={[5.8, 6.2, 128]} />
                        <meshBasicMaterial
                            color="#FFFFFF"
                            transparent={true}
                            opacity={0.1}
                            side={THREE.DoubleSide}
                        />
                    </mesh>

                    {/* Realistic Ring Shadow cast on planet surface */}
                    <mesh position={[0, 0.01, 0]}>
                        <ringGeometry args={[2.8, 5.8, 128]} />
                        <meshBasicMaterial
                            color="#000000"
                            transparent={true}
                            opacity={0.6}
                            side={THREE.FrontSide}
                            depthWrite={false}
                        />
                    </mesh>
                </group>
            )}

            {/* Atmosphere Glow (NASA Eyes Style Fresnel) */}
            <mesh ref={atmosphereRef}>
                <sphereGeometry args={[2.28, 128, 128]} />
                <meshPhongMaterial
                    transparent
                    opacity={0.3}
                    color={color}
                    side={THREE.BackSide}
                    blending={THREE.AdditiveBlending}
                />
            </mesh>

            {/* Subtle Outer Glow */}
            <mesh scale={1.05}>
                <sphereGeometry args={[2.3, 128, 128]} />
                <meshPhongMaterial
                    transparent
                    opacity={0.08}
                    color={color}
                    side={THREE.BackSide}
                    blending={THREE.AdditiveBlending}
                />
            </mesh>
        </group>
    );
}

interface Planet3DViewerProps {
    planetColor: string;
    planetName: string;
    textureUrl?: string;
    ringTextureUrl?: string;
}

export default function Planet3DViewer({ planetColor, planetName, textureUrl, ringTextureUrl }: Planet3DViewerProps) {
    return (
        <div className="relative w-full aspect-square group rounded-[2rem] overflow-hidden">
            {/* Deep Space Background */}
            <div className="absolute inset-0 bg-black z-0" />

            <Canvas shadows gl={{ antialias: true, alpha: true }} dpr={[1, 2]}>
                <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={35} />

                {/* Space Environment */}
                <Stars radius={100} depth={50} count={9000} factor={6} saturation={0} fade speed={1.5} />

                {/* Realistic Physics-Based Lighting (NASA Style) */}
                <ambientLight intensity={0.15} /> {/* Dark shadows for space contrast */}

                {/* Main Sun Source - Strong Directional Light for sharp shadows */}
                <directionalLight
                    position={[50, 20, 30]}
                    intensity={4}
                    color="#FFFAEE"
                    castShadow
                    shadow-mapSize={[2048, 2048]}
                    shadow-bias={-0.0001}
                />

                {/* Subtle Rim Light (scattering) */}
                <spotLight position={[-20, 0, -10]} intensity={2} color="#445588" angle={0.5} penumbra={1} />

                {/* Main Object with NASA Float Effect */}
                <Suspense fallback={null}>
                    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
                        <RotatingPlanet color={planetColor} textureUrl={textureUrl} ringTextureUrl={ringTextureUrl} planetName={planetName} />
                    </Float>
                </Suspense>

                <OrbitControls
                    enableZoom={true}
                    enablePan={false}
                    minDistance={4.5}
                    maxDistance={15}
                    rotateSpeed={0.5}
                    zoomSpeed={0.7}
                    enableDamping
                    dampingFactor={0.04}
                />
            </Canvas>

            {/* NASA Style Real-time Badge */}
            <div className="absolute top-8 left-8 z-10">
                <div className="flex items-center space-x-3 px-4 py-2 bg-white/5 backdrop-blur-xl rounded-full border border-white/10">
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_10px_#22c55e]" />
                    <span className="text-[10px] text-white/70 uppercase tracking-[0.3em] font-medium">Live Render: {planetName}</span>
                </div>
            </div>

            {/* NASA Eyes Navigation Hint */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 opacity-0 group-hover:opacity-100 transition-all duration-700">
                <div className="px-6 py-2 bg-black/40 backdrop-blur-md rounded-full border border-white/5">
                    <p className="text-[10px] text-zinc-500 uppercase tracking-spacex">
                        Orbit &bull; Zoom &bull; Explore
                    </p>
                </div>
            </div>
        </div>
    );
}
