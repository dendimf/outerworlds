'use client';

import { usePlanets } from '@/hooks/usePlanets';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { useEffect, useState, Suspense } from 'react';
import { Planet } from '@/types';
import dynamic from 'next/dynamic';

const Planet3DViewer = dynamic(() => import('./Planet3DViewer'), {
    ssr: false,
    loading: () => (
        <div className="w-full h-[400px] flex items-center justify-center bg-space-black rounded-2xl border-4 border-cosmic-cyan/30">
            <p className="text-cosmic-cyan font-mono animate-pulse">Loading 3D View...</p>
        </div>
    ),
});

interface PlanetDetailPageProps {
    planetId: string;
    planetUuid: string;
}

export default function PlanetDetailPage({ planetId, planetUuid }: PlanetDetailPageProps) {
    const { planets } = usePlanets();
    const router = useRouter();
    const [planet, setPlanet] = useState<Planet | null>(null);

    useEffect(() => {
        const foundPlanet = planets.find(
            (p: Planet) => p.id === planetId || p.uuid === planetUuid
        );
        setPlanet(foundPlanet || null);
    }, [planets, planetId, planetUuid]);

    if (!planet) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-space-black">
                <div className="text-cosmic-cyan text-xl font-mono animate-pulse">
                    LOADING PLANET DATA...
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-spacex-black text-spacex-white font-sans">
            {/* Back Button - SpaceX Style */}
            <button
                onClick={() => router.push('/')}
                className="fixed top-8 left-8 z-50 px-8 py-3 border border-spacex-white-30 hover:border-spacex-white hover:bg-spacex-white hover:text-black transition-all duration-500 font-bold tracking-widest text-xs uppercase"
            >
                ← BACK TO SOLAR SYSTEM
            </button>

            <div className="max-w-7xl mx-auto px-6 py-24">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-spacex-white-15 pb-10 mb-16 gap-8 animate-fade-in">
                    <div className="space-y-4">
                        <h1 className="text-6xl md:text-9xl font-display font-bold text-spacex-white leading-none">
                            {planet.name}
                        </h1>
                        <p className="text-xl md:text-2xl text-spacex-white-70 font-display tracking-spacex uppercase">
                            {planet.tagline}
                        </p>
                    </div>
                    <div className="flex items-center space-x-8">
                        <div className="text-right">
                            <p className="text-spacex-white-50 text-xs tracking-widest uppercase mb-1">DISTANCE</p>
                            <p className="text-2xl font-bold">{planet.avg_distance_from_earth_km.toLocaleString()} KM</p>
                        </div>
                        <div className="h-12 w-px bg-spacex-white-15 hidden md:block"></div>
                        <div className="text-right">
                            <p className="text-spacex-white-50 text-xs tracking-widest uppercase mb-1">TRAVEL TIME</p>
                            <p className="text-2xl font-bold uppercase">{planet.travel_time_display}</p>
                        </div>
                    </div>
                </div>

                {/* Main Content Grid */}
                <div className="grid lg:grid-cols-2 gap-20">
                    {/* 3D Planet Viewer */}
                    <div className="relative animate-slide-up">
                        <Planet3DViewer
                            planetColor={planet.color}
                            planetName={planet.name}
                            textureUrl={planet.texture_map}
                            ringTextureUrl={planet.ring_texture}
                        />
                    </div>

                    {/* Planet Information */}
                    <div className="space-y-16 animate-slide-up" style={{ animationDelay: '200ms' }}>
                        <div className="space-y-6">
                            <h2 className="text-spacex-white font-bold tracking-widest text-sm uppercase">OVERVIEW</h2>
                            <p className="text-spacex-white-70 text-lg leading-relaxed font-light">
                                {planet.description}
                            </p>
                        </div>

                        <div className="grid grid-cols-2 gap-x-12 gap-y-12">
                            <div className="space-y-2 group">
                                <p className="text-spacex-white-50 text-xs tracking-widest uppercase">DIAMETER</p>
                                <p className="text-3xl font-medium border-b border-spacex-white-15 pb-4 group-hover:border-spacex-white transition-colors duration-500">{planet.diameter.toLocaleString()} KM</p>
                            </div>
                            <div className="space-y-2 group">
                                <p className="text-spacex-white-50 text-xs tracking-widest uppercase">ATMOSPHERE</p>
                                <p className="text-3xl font-medium border-b border-spacex-white-15 pb-4 group-hover:border-spacex-white transition-colors duration-500">{planet.atmosphere}</p>
                            </div>
                            <div className="space-y-2 group">
                                <p className="text-spacex-white-50 text-xs tracking-widest uppercase">AVG TEMP</p>
                                <p className="text-3xl font-medium border-b border-spacex-white-15 pb-4 group-hover:border-spacex-white transition-colors duration-500">{planet.avg_temperature}</p>
                            </div>
                            <div className="space-y-2 group">
                                <p className="text-spacex-white-50 text-xs tracking-widest uppercase">YEAR LENGTH</p>
                                <p className="text-3xl font-medium border-b border-spacex-white-15 pb-4 group-hover:border-spacex-white transition-colors duration-500">{planet.year_length}</p>
                            </div>
                        </div>

                        <div className="bg-spacex-gray/10 border border-spacex-white-15 p-10 space-y-4 hover:border-spacex-white transition-all duration-500">
                            <p className="text-spacex-white font-bold tracking-widest text-xs uppercase italic">💡 MISSION INSIGHT</p>
                            <p className="text-spacex-white-70 text-xl leading-relaxed italic font-light">"{planet.fun_fact}"</p>
                        </div>

                        <div className="pt-8">
                            <button
                                onClick={() => router.push('/')}
                                className="w-full py-6 border-2 border-spacex-white text-spacex-white font-bold tracking-widest hover:bg-spacex-white hover:text-black transition-all duration-500 uppercase text-sm"
                            >
                                CONTINUE DISCOVERY
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
