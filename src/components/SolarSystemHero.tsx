'use client';

export default function SolarSystemHero() {
    return (
        <div className="w-full h-screen bg-spacex-black relative overflow-hidden">
            {/* High-quality Hero Background */}
            <div className="absolute inset-0 z-0">
                <div
                    className="absolute inset-0 bg-[url('https://media.cnn.com/api/v1/images/stellar/prod/181115180453-01-mars-best-moments-mars-globe-valles-marineris-enhanced.jpg?q=w_1576,c_fill')] bg-cover bg-center opacity-100"
                ></div>
                <div className="absolute inset-0 bg-gradient-to-b from-spacex-black/60 via-transparent to-spacex-black"></div>
            </div>

            {/* Title Overlay - SpaceX Style */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center z-10 px-6">
                <h2 className="text-xl md:text-2xl font-display font-medium text-spacex-white mb-6 tracking-[0.4em] animate-fade-in uppercase">
                    EARTH TO MARS
                </h2>
                <h1 className="text-6xl md:text-[120px] font-display font-bold text-spacex-white mb-8 tracking-widest leading-none animate-flash">
                    OUTER WORLDS
                </h1>
                <div className="h-px w-24 bg-spacex-white mb-8 animate-fade-in delay-500"></div>
                <p className="text-sm md:text-base text-spacex-white-70 max-w-xl uppercase tracking-[0.2em] animate-fade-in delay-700 leading-relaxed font-light">
                    Redefining our reach across the solar system.
                    One planet at a time.
                </p>

                <div className="mt-16 animate-fade-in delay-1000">
                    <button
                        onClick={() => {
                            const planetsSection = document.querySelector('#planets');
                            if (planetsSection) {
                                planetsSection.scrollIntoView({ behavior: 'smooth' });
                            } else {
                                window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
                            }
                        }}
                        className="px-12 py-5 border border-spacex-white text-spacex-white font-bold tracking-widest hover:bg-spacex-white hover:text-black transition-all duration-300 uppercase text-xs cursor-pointer z-50 relative animate-flash"
                    >
                        Explore Destinations
                    </button>
                </div>
            </div>

            {/* Minimalist Scroll Indicator */}
            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10 animate-pulse">
                <div className="flex flex-col items-center space-y-4">
                    <div className="w-px h-24 bg-gradient-to-t from-spacex-white via-spacex-white/50 to-transparent"></div>
                </div>
            </div>
        </div>
    );
}
