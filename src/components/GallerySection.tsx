'use client';

import { useGallery } from '@/hooks/useGallery';
import Image from 'next/image';

export default function GallerySection() {
    const { gallery, loading } = useGallery();

    return (
        <section className="min-h-screen py-32 px-6 bg-black border-t border-white/5">
            <div className="max-w-7xl mx-auto space-y-24">
                <div className="text-center space-y-6">
                    <h2 className="text-[10px] uppercase tracking-[0.6em] text-zinc-500">
                        Mission Archive
                    </h2>
                    <h1 className="text-5xl md:text-8xl font-display font-medium text-white tracking-tighter">
                        MISSION HIGHLIGHTS
                    </h1>
                    <div className="h-px w-24 bg-white/20 mx-auto mt-12"></div>
                </div>

                {loading ? (
                    <div className="flex flex-col items-center justify-center py-48 space-y-6">
                        <div className="w-8 h-8 border-t-2 border-white rounded-full animate-spin"></div>
                        <p className="text-zinc-500 font-display tracking-[0.3em] text-[10px] uppercase">
                            Establishing Telemetry...
                        </p>
                    </div>
                ) : gallery.length > 0 ? (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-1">
                        {gallery.map((item, index) => (
                            <div
                                key={item.id || index}
                                className="group relative aspect-[16/10] overflow-hidden bg-zinc-900 border border-white/5 cursor-crosshair"
                            >
                                <Image
                                    src={item.url}
                                    alt={item.caption}
                                    fill
                                    className="object-cover grayscale transition-all duration-1000 group-hover:scale-105"
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                />

                                {/* Scanline Effect */}
                                <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-10 transition-opacity duration-300">
                                    <div className="w-full h-[1px] bg-white animate-[scan_4s_linear_infinite]" />
                                </div>

                                {/* Content Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                                    <p className="text-white text-sm font-light tracking-wide mb-2">
                                        {item.caption}
                                    </p>
                                    <p className="text-white/40 text-[9px] tracking-[0.2em] uppercase">
                                        Source: {item.credit}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-48">
                        <p className="text-zinc-700 font-display tracking-widest text-xs uppercase">
                            No active signals found in archive
                        </p>
                    </div>
                )}
            </div>
        </section>
    );
}
