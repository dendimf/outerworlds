import { createClient } from '@supabase/supabase-js';

// Credentials from .env.local
const supabaseUrl = 'https://goeoukehwriegdwbnekj.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdvZW91a2Vod3JpZWdkd2JuZWtqIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3MDUxNzk3NywiZXhwIjoyMDg2MDkzOTc3fQ.DWglUWaKUZ2PdrCbggd_I1iZmbxHhH1-QyHTXjoXG98';

const supabase = createClient(supabaseUrl, supabaseKey);

const cleanGalleryData = [
    {
        planet: 'Falcon 9',
        url: 'https://images.unsplash.com/photo-1516849841032-87cbac4d88f7?w=1600&q=90',
        caption: 'Falcon 9 Launch - Starlink Mission',
        credit: 'SpaceX/Unsplash'
    },
    {
        planet: 'Falcon Heavy',
        url: 'https://images.unsplash.com/photo-1517976487492-5750f3195933?w=1600&q=90',
        caption: 'Falcon Heavy Launch',
        credit: 'SpaceX/Unsplash'
    },
    {
        planet: 'Starship',
        url: 'https://images.unsplash.com/photo-1658150691365-cf67cb7fca7d?q=80&w=689&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        caption: 'Starship on Launch Pad',
        credit: 'SpaceX/Unsplash'
    },
    // NO CREW DRAGON HERE
    {
        planet: 'Falcon 9',
        url: 'https://images.unsplash.com/photo-1516850228053-a807778c4e0f?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        caption: 'Falcon 9 Night Launch',
        credit: 'SpaceX/Unsplash'
    },
    {
        planet: 'Starship',
        url: 'https://www.nasa.gov/wp-content/uploads/2024/03/flight-3-liftoff-20240314-001195.jpg',
        caption: 'Starship Integrated Flight Test',
        credit: 'SpaceX/NASA'
    },
    {
        planet: 'Falcon 9',
        url: 'https://images.unsplash.com/photo-1457364559154-aa2644600ebb?q=80&w=2691&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        caption: 'Falcon 9 First Stage Landing',
        credit: 'SpaceX/Unsplash'
    },
    {
        planet: 'Dragon',
        url: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=2672&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        caption: 'Dragon Docked to ISS',
        credit: 'NASA/Unsplash'
    }
];

async function nuclearOption() {
    console.log('☢️ INITIATING NUCLEAR CLEANUP ☢️');

    // 1. INSPECT GALLERIES
    const { data: initialData, error: initialError } = await supabase.from('galleries').select('*');
    if (initialError) console.error('Error fetching initial galleries:', initialError);
    else {
        console.log(`🧐 Found ${initialData.length} items in 'galleries' table.`);
        const dragon = initialData.find(i => i.caption.includes('Crew Dragon'));
        if (dragon) console.log('⚠️ CREW DRAGON FOUND FOUND IN DB:', dragon);
        else console.log('✅ Crew Dragon NOT found in DB list (weird).');
    }

    // 2. WIPE GALLERIES
    console.log('🧹 Wiping galleries table...');
    // Delete everything using a filter that matches all UUIDs (greater than empty UUID)
    const { error: deleteError } = await supabase.from('galleries').delete().neq('id', '00000000-0000-0000-0000-000000000000');
    if (deleteError) console.error('❌ Wipe failed:', deleteError);
    else console.log('✅ Wiped galleries table.');

    // 3. RE-SEED
    console.log('🌱 Re-seeding clean data...');
    const { error: seedError } = await supabase.from('galleries').insert(cleanGalleryData);
    if (seedError) console.error('❌ Re-seed failed:', seedError);
    else console.log('✅ Re-seeded 7 clean items.');

    // 4. CHECK PLANETS
    console.log('🪐 Checking Neptune...');
    const { data: neptune, error: neptuneError } = await supabase
        .from('planets')
        .select('*')
        .ilike('id', 'neptune')
        .single();

    if (neptuneError) console.error('❌ Error fetching Neptune:', neptuneError);
    else {
        console.log('Neptune Texture in DB:', neptune.texture_map);
        // Force update just in case
        const stableTexture = 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Solarsystemscope_texture_2k_neptune.jpg/1024px-Solarsystemscope_texture_2k_neptune.jpg';
        if (neptune.texture_map !== stableTexture) {
            console.log('🛠️ Updating Neptune texture to stable one...');
            await supabase.from('planets').update({ texture_map: stableTexture }).eq('id', neptune.id);
            console.log('✅ Neptune updated.');
        } else {
            console.log('✅ Neptune texture is already correct.');
        }
    }
}

nuclearOption();
