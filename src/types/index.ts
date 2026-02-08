export interface Planet {
    id: string;
    uuid: string;
    name: string;
    slug: string;
    tagline: string;
    description: string;
    diameter: number; // km
    atmosphere: string;
    avg_temperature: string;
    year_length: string;
    avg_distance_from_earth_km: number;
    travel_time_days: number;
    travel_time_display: string;
    fun_fact: string;
    featured_image: string;
    image_credit: string;
    order: number;
    color: string; // Hex for 3D representation
    texture_map?: string; // Path to texture
    ring_texture?: string; // Path to ring texture (for Saturn)
}

export interface GalleryItem {
    id?: string;
    planet: string;
    url: string;
    caption: string;
    credit: string;
}

export interface MarsMission {
    id?: string;
    launch_date: string;
    mission_name: string;
    description: string;
}
