'use client';

import { useState, useEffect } from 'react';
import { GalleryItem } from '@/types';

export function useGallery() {
    const [gallery, setGallery] = useState<GalleryItem[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchGallery() {
            try {
                console.log('🖼️ Fetching gallery from /api/gallery...');
                const response = await fetch(`/api/gallery?t=${Date.now()}`);
                console.log('📡 Gallery API response status:', response.status);

                if (response.ok) {
                    const data = await response.json();
                    console.log('✅ Gallery data received:', data.length, 'items');
                    console.log('📸 Gallery items:', data);
                    setGallery(data);
                } else {
                    console.error('❌ Gallery API failed with status:', response.status);
                }
            } catch (error) {
                console.error('❌ Failed to fetch gallery:', error);
            } finally {
                setLoading(false);
            }
        }

        fetchGallery();
    }, []);

    return { gallery, loading };
}
