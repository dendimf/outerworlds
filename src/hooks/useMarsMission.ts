'use client';

import { useState, useEffect } from 'react';
import { MarsMission } from '@/types';

export function useMarsMission() {
    const [mission, setMission] = useState<MarsMission | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchMission() {
            try {
                const response = await fetch('/api/mars-mission');
                if (response.ok) {
                    const data = await response.json();
                    setMission(data);
                }
            } catch (error) {
                console.error('Failed to fetch Mars mission:', error);
                // Fallback mission data
                setMission({
                    launch_date: '2026-09-01T00:00:00Z',
                    mission_name: 'Mars 2026',
                    description: 'Next generation Mars exploration mission'
                });
            } finally {
                setLoading(false);
            }
        }

        fetchMission();
    }, []);

    return { mission, loading };
}
