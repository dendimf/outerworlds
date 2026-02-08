'use client';

import { usePlanets } from '@/hooks/usePlanets';
import PlanetSection from './PlanetSection';
import MarsCountdown from './MarsCountdown';
import MissionSection from './MissionSection';
import GallerySection from './GallerySection';
import SolarSystemHero from './SolarSystemHero';

export default function HomePage() {
    const { planets, loading } = usePlanets();

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-space-black">
                <div className="text-cosmic-cyan text-xl font-mono animate-pulse">
                    LOADING SOLAR SYSTEM...
                </div>
            </div>
        );
    }

    return (
        <div className="relative">
            {/* Hero / 3D Background */}
            <div id="solar-system" className="h-screen z-0">
                <SolarSystemHero />
            </div>

            {/* Content Scroll Flow */}
            <div className="relative z-10 bg-space-black">

                {/* Mars Mission Countdown */}
                <MarsCountdown />

                {/* Planet Sections */}
                <div className="space-y-0 bg-space-black">
                    {planets.map((planet) => (
                        <PlanetSection key={planet.id} planet={planet} />
                    ))}
                </div>

                {/* Mission Section */}
                <div id="mission">
                    <MissionSection />
                </div>

                {/* Gallery Section */}
                <div id="gallery">
                    <GallerySection />
                </div>

                {/* Footer Spacer */}
                <div className="h-[20vh] bg-space-black" />
            </div>
        </div>
    );
}
