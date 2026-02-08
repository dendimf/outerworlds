'use client';

import { useState, useEffect } from 'react';
import { Planet } from '@/types';

// Static fallback data
const STATIC_PLANETS: Planet[] = [
    {
        id: 'mercury',
        name: 'Mercury',
        uuid: 'dcf8d8e3-5321-4d32-9382-74d324204523',
        slug: 'mercury',
        tagline: 'The Swift Planet',
        description: 'Mercury is the smallest planet in our solar system and closest to the Sun. It is only slightly larger than Earth\'s Moon. Mercury is the fastest planet, zipping around the Sun every 88 Earth days.',
        featured_image: 'https://upload.wikimedia.org/wikipedia/commons/d/d4/Mercury_in_color_-_Prockter07_centered.jpg',
        image_credit: 'NASA/Johns Hopkins University Applied Physics Laboratory/Carnegie Institution of Washington',
        order: 1,
        color: '#A5A5A5',
        texture_map: '/textures/mercury.jpg',
        diameter: 4879,
        atmosphere: 'Thin (Oxygen, Sodium, Hydrogen)',
        avg_temperature: '-180°C to 430°C',
        year_length: '88 Earth Days',
        avg_distance_from_earth_km: 77000000,
        travel_time_days: 40,
        travel_time_display: '40 Days',
        fun_fact: 'Mercury shrinks as it cools, creating massive cliffs called scarps that can be hundreds of miles long and up to a mile high.'
    },
    {
        id: 'venus',
        name: 'Venus',
        uuid: '849c4501-c50d-4f79-8172-358055642a8b',
        slug: 'venus',
        tagline: 'Earth\'s Evil Twin',
        description: 'Venus spins slowly in the opposite direction from most planets. Its thick atmosphere traps heat in a runaway greenhouse effect, making it the hottest planet in our solar system.',
        featured_image: 'https://upload.wikimedia.org/wikipedia/commons/e/e5/Venus-real_color.jpg',
        image_credit: 'NASA/JPL-Caltech',
        order: 2,
        color: '#E3BB76',
        texture_map: '/textures/venus.jpg',
        diameter: 12104,
        atmosphere: 'Thick (Carbon Dioxide, Nitrogen)',
        avg_temperature: '462°C',
        year_length: '225 Earth Days',
        avg_distance_from_earth_km: 41000000,
        travel_time_days: 108,
        travel_time_display: '3-5 Months',
        fun_fact: 'A day on Venus is longer than a year on Venus due to slow rotation.'
    },
    {
        id: 'earth',
        name: 'Earth',
        uuid: 'e713583a-f10e-4340-911d-231145100912',
        slug: 'earth',
        tagline: 'The Pale Blue Dot',
        description: 'Earth is our home planet. It is the only place we know of so far that\'s inhabited by living things. It\'s also the only planet in our solar system with liquid water on the surface.',
        featured_image: 'https://upload.wikimedia.org/wikipedia/commons/c/cb/The_Blue_Marble_%28remastered%29.jpg',
        image_credit: 'NASA',
        order: 3,
        color: '#4B70DD',
        texture_map: '/textures/earth.jpg',
        diameter: 12742,
        atmosphere: 'Nitrogen, Oxygen',
        avg_temperature: '15°C',
        year_length: '365.25 Days',
        avg_distance_from_earth_km: 0,
        travel_time_days: 0,
        travel_time_display: 'Origin',
        fun_fact: 'Earth is the only planet not named after a Greek or Roman deity.'
    },
    {
        id: 'mars',
        name: 'Mars',
        uuid: '4f964205-24e5-4074-9844-325492318751',
        slug: 'mars',
        tagline: 'The Red Planet',
        description: 'Mars is a dusty, cold, desert world with a very thin atmosphere. There is strong evidence that Mars was – billions of years ago – wetter and warmer, with a thick atmosphere.',
        featured_image: 'https://upload.wikimedia.org/wikipedia/commons/0/02/OSIRIS_Mars_true_color.jpg',
        image_credit: 'ESA/Rosetta/MPS for OSIRIS Team',
        order: 4,
        color: '#E27B58',
        texture_map: '/textures/mars.jpg',
        diameter: 6779,
        atmosphere: 'Thin (Carbon Dioxide, Argon)',
        avg_temperature: '-63°C',
        year_length: '687 Earth Days',
        avg_distance_from_earth_km: 78000000,
        travel_time_days: 210,
        travel_time_display: '7 Months',
        fun_fact: 'Mars is home to Olympus Mons, the tallest volcano in the solar system.'
    },
    {
        id: 'jupiter',
        name: 'Jupiter',
        uuid: '68394012-7813-4310-8547-193478912301',
        slug: 'jupiter',
        tagline: 'King of Planets',
        description: 'Jupiter has a long history of surprising scientists—all the way back to 1610 when Galileo Galilei found the first moons beyond Earth. That discovery changed the way we see the universe.',
        featured_image: 'https://upload.wikimedia.org/wikipedia/commons/e/e2/Jupiter.jpg',
        image_credit: 'NASA/ESA/Hubble',
        order: 5,
        color: '#C88B3A',
        texture_map: '/textures/jupiter.jpg',
        diameter: 139820,
        atmosphere: 'Hydrogen, Helium',
        avg_temperature: '-108°C',
        year_length: '12 Earth Years',
        avg_distance_from_earth_km: 628000000,
        travel_time_days: 2190,
        travel_time_display: '6 Years',
        fun_fact: 'Jupiter’s Great Red Spot is a gigantic storm that’s about twice the size of Earth and has raged for over a century.'
    },
    {
        id: 'saturn',
        name: 'Saturn',
        uuid: 'a8934123-4321-4091-8431-739182371239',
        slug: 'saturn',
        tagline: 'The Ringed Jewel',
        description: 'Adorned with a dazzling, complex system of icy rings, Saturn is unique in our solar system. The other giant planets have rings, but none are as spectacular as Saturn\'s.',
        featured_image: 'https://upload.wikimedia.org/wikipedia/commons/c/c7/Saturn_during_Equinox.jpg',
        image_credit: 'NASA/JPL-Caltech/Space Science Institute',
        order: 6,
        color: '#C5AB6E',
        texture_map: '/textures/saturn.jpg',
        ring_texture: '/textures/saturn_ring.png',
        diameter: 116460,
        atmosphere: 'Hydrogen, Helium',
        avg_temperature: '-139°C',
        year_length: '29 Earth Years',
        avg_distance_from_earth_km: 1200000000,
        travel_time_days: 2555,
        travel_time_display: '7 Years',
        fun_fact: 'Saturn is the only planet in our solar system that is less dense than water.'
    },
    {
        id: 'uranus',
        name: 'Uranus',
        uuid: 'b7834912-4321-4091-8431-739182371239',
        slug: 'uranus',
        tagline: 'Sideways Ice Giant',
        description: 'Uranus is the only giant planet whose equator is nearly at right angles to its orbit. A collision with an Earth-sized object may have tipped Uranus on its side long ago.',
        featured_image: 'https://upload.wikimedia.org/wikipedia/commons/3/3d/Uranus2.jpg',
        image_credit: 'NASA/JPL-Caltech',
        order: 7,
        color: '#C6D3E3',
        texture_map: '/textures/uranus.jpg',
        diameter: 50724,
        atmosphere: 'Hydrogen, Helium, Methane',
        avg_temperature: '-195°C',
        year_length: '84 Earth Years',
        avg_distance_from_earth_km: 2720000000,
        travel_time_days: 5475,
        travel_time_display: '15 Years',
        fun_fact: 'Uranus has 27 known moons, and they are named after characters from the works of William Shakespeare and Alexander Pope.'
    },
    {
        id: 'neptune',
        name: 'Neptune',
        uuid: 'f2349123-4321-4091-8431-739182371239',
        slug: 'neptune',
        tagline: 'The Windy Giant',
        description: 'Dark, cold and whipped by supersonic winds, ice giant Neptune is the eighth and most distant planet in our solar system. It is the only planet in our solar system not visible to the naked eye.',
        featured_image: 'https://upload.wikimedia.org/wikipedia/commons/6/63/Neptune_-_Voyager_2_%2829347980845%29_flattened_crop.jpg',
        image_credit: 'NASA/JPL-Caltech',
        order: 8,
        color: '#3E54E8',
        texture_map: '/textures/neptune.jpg',
        diameter: 49244,
        atmosphere: 'Hydrogen, Helium, Methane',
        avg_temperature: '-201°C',
        year_length: '164.8 Earth Years',
        avg_distance_from_earth_km: 4350000000,
        travel_time_days: 8395,
        travel_time_display: '23 Years',
        fun_fact: 'Neptune has the strongest winds in the solar system, reaching speeds of 1,200 miles per hour.'
    }
];

export function usePlanets() {
    const [planets, setPlanets] = useState<Planet[]>(STATIC_PLANETS);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchPlanets() {
            try {
                const response = await fetch(`/api/planets?t=${Date.now()}`);
                if (response.ok) {
                    const data = await response.json();
                    if (data && data.length > 0) {
                        // Merge with static data to preserve textures if missing
                        const mergedData = data.map((livePlanet: Planet) => {
                            const staticPlanet = STATIC_PLANETS.find(
                                p => p.id === livePlanet.id || p.slug === livePlanet.slug
                            );

                            // FORCE OVERRIDE: Always use static verified textures to warn against DB errors
                            // This ensures the 3D viewer always gets the working GitHub raw textures
                            const texture = staticPlanet?.texture_map || livePlanet.texture_map || '';

                            return {
                                ...livePlanet,
                                ring_texture: staticPlanet?.ring_texture,
                                texture_map: texture,
                                featured_image: livePlanet.featured_image || staticPlanet?.featured_image,
                                color: livePlanet.color || staticPlanet?.color || '#FFFFFF',
                                name: livePlanet.name || staticPlanet?.name || 'Unknown Planet',
                                description: livePlanet.description || staticPlanet?.description,
                                fun_fact: livePlanet.fun_fact || staticPlanet?.fun_fact
                            };
                        });
                        setPlanets(mergedData);
                    }
                }
            } catch (error) {
                console.error('Failed to fetch planets, using static data:', error);
            } finally {
                setLoading(false);
            }
        }

        fetchPlanets();
    }, []);

    return { planets, loading };
}
