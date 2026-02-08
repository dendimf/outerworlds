'use client';

import { Planet } from '@/types';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

interface PlanetSectionProps {
    planet: Planet;
}

export default function PlanetSection({ planet }: PlanetSectionProps) {
    const router = useRouter();

    const handleOpenDetail = () => {
        router.push(`/${planet.id}/${planet.uuid}`);
    };

    return (
        <section className="min-h-screen flex items-center justify-center py-32 px-6 bg-spacex-black border-t border-spacex-white-15">
            <div className="max-w-7xl w-full grid lg:grid-cols-2 gap-24 items-center">

                {/* Planet Visual - SpaceX Style */}
                <div className="relative group cursor-pointer order-2 lg:order-1" onClick={handleOpenDetail}>
                    <div className="relative aspect-square overflow-hidden border border-spacex-white-15 transition-all duration-700 group-hover:border-spacex-white">
                        <Image
                            src={planet.featured_image}
                            alt={planet.name}
                            fill
                            className="object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700 group-hover:scale-110"
                            sizes="(max-width: 768px) 100vw, 50vw"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-spacex-black via-transparent to-transparent opacity-60"></div>

                        {/* Interactive Overlay */}
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                            <div className="px-8 py-3 bg-spacex-white text-black font-bold tracking-widest text-xs uppercase">
                                VIEW {planet.name}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Planet Info - SpaceX Style */}
                <div className="space-y-12 order-1 lg:order-2 animate-slide-up">
                    <div className="space-y-4">
                        <h2 className="text-spacex-white font-bold tracking-widest text-sm uppercase mb-4">PLANET PROFILE</h2>
                        <h1 className="text-6xl md:text-8xl font-display font-bold text-spacex-white leading-none">
                            {planet.name}
                        </h1>
                        <p className="text-xl md:text-2xl text-spacex-white-70 font-display tracking-spacex uppercase">
                            {planet.tagline}
                        </p>
                    </div>

                    <p className="text-spacex-white-70 text-lg leading-relaxed font-light border-l border-spacex-white-30 pl-8">
                        {planet.description}
                    </p>

                    <div className="grid grid-cols-2 gap-x-12 gap-y-8">
                        <div className="space-y-1 group">
                            <p className="text-spacex-white-50 text-[10px] tracking-widest uppercase">DIAMETER</p>
                            <p className="text-2xl font-medium text-spacex-white">{planet.diameter.toLocaleString()} KM</p>
                            <div className="h-px w-0 group-hover:w-full bg-spacex-white-30 transition-all duration-500"></div>
                        </div>
                        <div className="space-y-1 group">
                            <p className="text-spacex-white-50 text-[10px] tracking-widest uppercase">ATMOSPHERE</p>
                            <p className="text-2xl font-medium text-spacex-white">{planet.atmosphere}</p>
                            <div className="h-px w-0 group-hover:w-full bg-spacex-white-30 transition-all duration-500"></div>
                        </div>
                        <div className="space-y-1 group">
                            <p className="text-spacex-white-50 text-[10px] tracking-widest uppercase">TEMPERATURE</p>
                            <p className="text-2xl font-medium text-spacex-white">{planet.avg_temperature}</p>
                            <div className="h-px w-0 group-hover:w-full bg-spacex-white-30 transition-all duration-500"></div>
                        </div>
                        <div className="space-y-1 group">
                            <p className="text-spacex-white-50 text-[10px] tracking-widest uppercase">YEAR LENGTH</p>
                            <p className="text-2xl font-medium text-spacex-white">{planet.year_length}</p>
                            <div className="h-px w-0 group-hover:w-full bg-spacex-white-30 transition-all duration-500"></div>
                        </div>
                    </div>

                    <div className="pt-8 flex items-center space-x-12">
                        <div className="space-y-1">
                            <p className="text-spacex-white-50 text-[10px] tracking-widest uppercase mb-1">TRAVEL TIME</p>
                            <p className="text-4xl font-bold text-spacex-white uppercase">
                                {planet.travel_time_display}
                            </p>
                        </div>
                        <button
                            onClick={handleOpenDetail}
                            className="bg-spacex-white text-black px-12 py-5 font-bold tracking-widest uppercase text-xs hover:bg-transparent hover:text-spacex-white border border-spacex-white transition-all duration-300 animate-flash"
                        >
                            EXPLORE MISSION
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
