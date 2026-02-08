'use client';

import { useState, useEffect } from 'react';
import { useMarsMission } from '@/hooks/useMarsMission';

export default function MarsCountdown() {
    const { mission, loading } = useMarsMission();
    const [timeLeft, setTimeLeft] = useState({
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
    });

    useEffect(() => {
        if (!mission) return;

        const calculateTimeLeft = () => {
            const launchDate = new Date(mission.launch_date).getTime();
            const now = new Date().getTime();
            const difference = launchDate - now;

            if (difference > 0) {
                setTimeLeft({
                    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
                    minutes: Math.floor((difference / 1000 / 60) % 60),
                    seconds: Math.floor((difference / 1000) % 60),
                });
            }
        };

        calculateTimeLeft();
        const timer = setInterval(calculateTimeLeft, 1000);

        return () => clearInterval(timer);
    }, [mission]);

    if (loading || !mission) {
        return null;
    }

    return (
        <section className="min-h-screen flex items-center justify-center py-24 px-6 bg-spacex-black">
            <div className="max-w-5xl w-full space-y-16 animate-fade-in">
                <div className="text-center space-y-6 animate-flash">
                    <h2 className="text-4xl md:text-5xl font-display font-medium text-spacex-white tracking-spacex">
                        NEXT MARS MISSION
                    </h2>
                    <h1 className="text-6xl md:text-8xl font-display font-bold text-spacex-white">
                        {mission.mission_name}
                    </h1>
                    <p className="text-spacex-white-70 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
                        {mission.description}
                    </p>
                </div>

                {/* Countdown Timer */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-12 max-w-4xl mx-auto animate-flash">
                    <div className="space-y-2 text-center group">
                        <div className="text-7xl md:text-9xl font-display font-bold text-spacex-white leading-none transition-transform duration-500 group-hover:scale-105">
                            {timeLeft.days.toString().padStart(3, '0')}
                        </div>
                        <div className="text-spacex-white-50 text-sm md:text-base tracking-widest font-medium uppercase pt-4">
                            DAYS
                        </div>
                    </div>
                    <div className="space-y-2 text-center group">
                        <div className="text-7xl md:text-9xl font-display font-bold text-spacex-white leading-none transition-transform duration-500 group-hover:scale-105">
                            {timeLeft.hours.toString().padStart(2, '0')}
                        </div>
                        <div className="text-spacex-white-50 text-sm md:text-base tracking-widest font-medium uppercase pt-4">
                            HOURS
                        </div>
                    </div>
                    <div className="space-y-2 text-center group">
                        <div className="text-7xl md:text-9xl font-display font-bold text-spacex-white leading-none transition-transform duration-500 group-hover:scale-105">
                            {timeLeft.minutes.toString().padStart(2, '0')}
                        </div>
                        <div className="text-spacex-white-50 text-sm md:text-base tracking-widest font-medium uppercase pt-4">
                            MINUTES
                        </div>
                    </div>
                    <div className="space-y-2 text-center group">
                        <div className="text-7xl md:text-9xl font-display font-bold text-spacex-white leading-none transition-transform duration-500 group-hover:scale-105">
                            {timeLeft.seconds.toString().padStart(2, '0')}
                        </div>
                        <div className="text-spacex-white-50 text-sm md:text-base tracking-widest font-medium uppercase pt-4">
                            SECONDS
                        </div>
                    </div>
                </div>

                {/* Mission Details Section */}
                <div className="grid md:grid-cols-2 gap-12 pt-16 border-t border-spacex-white-15">
                    <div className="space-y-8 text-left">
                        <div className="space-y-2">
                            <h3 className="text-spacex-white font-bold tracking-wider text-sm">TIMELINE</h3>
                            <p className="text-spacex-white-70">Uncrewed missions are aimed for late 2026, with crewed missions following later.</p>
                        </div>
                        <div className="space-y-2">
                            <h3 className="text-spacex-white font-bold tracking-wider text-sm">THE GOAL</h3>
                            <p className="text-spacex-white-70">The 2026 mission is designed to test landing capabilities on the Martian surface, crucial for future crewed missions.</p>
                        </div>
                    </div>
                    <div className="space-y-8 text-left">
                        <div className="space-y-2">
                            <h3 className="text-spacex-white font-bold tracking-wider text-sm">CHALLENGES</h3>
                            <p className="text-spacex-white-70">The mission requires advanced, long-duration orbital refueling, which is still being developed and tested.</p>
                        </div>
                        <div className="space-y-2">
                            <h3 className="text-spacex-white font-bold tracking-wider text-sm">LAUNCH WINDOW</h3>
                            <p className="text-spacex-white-70 text-sm italic opacity-60">Note: Mars launch windows occur approximately every 26 months, meaning if 2026 is missed, the next opportunity is in 2028-2029.</p>
                        </div>
                    </div>
                </div>

                <div className="pt-12 flex flex-col items-center space-y-6">
                    <div className="h-px w-24 bg-spacex-blue"></div>
                    <p className="text-spacex-white font-medium tracking-wider-xl text-sm">
                        LAUNCH DATE | SEPTEMBER 1, 2026
                    </p>
                    <button
                        onClick={() => {
                            const missionSection = document.querySelector('#mission');
                            if (missionSection) {
                                missionSection.scrollIntoView({ behavior: 'smooth' });
                            }
                        }}
                        className="px-12 py-4 border-2 border-spacex-white text-spacex-white font-bold tracking-widest hover:bg-spacex-white hover:text-black transition-all duration-300 cursor-pointer z-50 relative animate-flash"
                    >
                        LEARN MORE
                    </button>
                </div>
            </div>
        </section>
    );
}
