'use client';

export default function MissionSection() {
    return (
        <section className="min-h-screen py-32 px-6 bg-spacex-black">
            <div className="max-w-7xl mx-auto space-y-24">
                <div className="text-center space-y-6">
                    <h2 className="text-4xl md:text-5xl font-display font-medium text-spacex-white tracking-spacex">
                        OUR MISSION
                    </h2>
                    <h1 className="text-5xl md:text-7xl font-display font-bold text-spacex-white">
                        EXPLORING THE COSMOS
                    </h1>
                    <div className="h-0.5 w-24 bg-spacex-white mx-auto mt-8"></div>
                </div>

                <div className="grid md:grid-cols-2 gap-16 items-center">
                    <div className="space-y-12 order-2 md:order-1">
                        <div className="space-y-4 group">
                            <h3 className="text-spacex-white font-bold tracking-widest text-sm uppercase">LONG-TERM STRATEGY</h3>
                            <p className="text-spacex-white-70 text-lg leading-relaxed border-l-2 border-spacex-white-15 pl-6 group-hover:border-spacex-white transition-colors duration-500">
                                The company's "real" mission remains the colonization of Mars to make humanity multi-planetary.
                                Every commercial launch and Starlink subscription is designed to fund the development of the Starship system.
                            </p>
                        </div>
                        <div className="space-y-4 group">
                            <h3 className="text-spacex-white font-bold tracking-widest text-sm uppercase">THE VISION</h3>
                            <p className="text-spacex-white-70 text-lg leading-relaxed border-l-2 border-spacex-white-15 pl-6 group-hover:border-spacex-white transition-colors duration-500">
                                Musk envisions that the Starship system will eventually transport one million people to a self-sustaining city on Mars by 2050.
                            </p>
                        </div>
                    </div>
                    <div className="order-1 md:order-2">
                        <div className="aspect-video bg-spacex-gray/20 border border-spacex-white-15 relative overflow-hidden group">
                            <div className="absolute inset-0 bg-[url('https://www.nasa.gov/wp-content/uploads/2024/03/flight-3-liftoff-20240314-001195.jpg')] bg-cover bg-center transition-transform duration-1000 group-hover:scale-110 opacity-60 grayscale"></div>
                            <div className="absolute inset-0 bg-gradient-to-t from-spacex-black via-transparent to-transparent"></div>
                            <div className="absolute bottom-8 left-8">
                                <p className="text-spacex-white font-bold tracking-widest text-xs">STARSHIP FLIGHT TEST</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid md:grid-cols-3 gap-12 pt-24">
                    <div className="space-y-6 text-center md:text-left">
                        <div className="text-3xl font-light text-spacex-white-30">01</div>
                        <h4 className="text-xl font-bold text-spacex-white tracking-widest">OBSERVE</h4>
                        <p className="text-spacex-white-70 leading-relaxed font-light">
                            Study the planets, mars, and celestial bodies that make up our solar system with scientific precision.
                        </p>
                    </div>
                    <div className="space-y-6 text-center md:text-left">
                        <div className="text-3xl font-light text-spacex-white-30">02</div>
                        <h4 className="text-xl font-bold text-spacex-white tracking-widest">EXPLORE</h4>
                        <p className="text-spacex-white-70 leading-relaxed font-light">
                            Push the boundaries of human knowledge through robotic missions and future crewed expeditions.
                        </p>
                    </div>
                    <div className="space-y-6 text-center md:text-left">
                        <div className="text-3xl font-light text-spacex-white-30">03</div>
                        <h4 className="text-xl font-bold text-spacex-white tracking-widest">UNDERSTAND</h4>
                        <p className="text-spacex-white-70 leading-relaxed font-light">
                            Gain insights into planetary formation, evolution, and the potential for life beyond Earth.
                        </p>
                    </div>
                </div>

                <div className="text-center pt-12">
                    <button
                        onClick={() => {
                            const gallerySection = document.querySelector('#gallery');
                            if (gallerySection) {
                                gallerySection.scrollIntoView({ behavior: 'smooth' });
                            }
                        }}
                        className="px-16 py-5 border border-spacex-white text-spacex-white font-bold tracking-widest hover:bg-spacex-white hover:text-black transition-all duration-300 uppercase text-xs cursor-pointer z-50 relative animate-flash"
                    >
                        Join the Journey
                    </button>
                </div>
            </div>
        </section>
    );
}
