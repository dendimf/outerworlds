import { createClient } from '@supabase/supabase-js';

// Supabase credentials
const supabaseUrl = 'https://goeoukehwriegdwbnekj.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdvZW91a2Vod3JpZWdkd2JuZWtqIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3MDUxNzk3NywiZXhwIjoyMDg2MDkzOTc3fQ.DWglUWaKUZ2PdrCbggd_I1iZmbxHhH1-QyHTXjoXG98';

const supabase = createClient(supabaseUrl, supabaseKey);

const spacexGallery = [
    { planet: 'SpaceX', url: 'https://www.spacex.com/static/images/backgrounds/f9_feature.webp', caption: 'Falcon 9 Launch', credit: 'SpaceX' },
    { planet: 'SpaceX', url: 'https://www.spacex.com/static/images/backgrounds/fh_feature.webp', caption: 'Falcon Heavy liftoff', credit: 'SpaceX' },
    { planet: 'SpaceX', url: 'https://www.spacex.com/static/images/backgrounds/dragon_feature.webp', caption: 'Dragon Spacecraft', credit: 'SpaceX' },
    { planet: 'SpaceX', url: 'https://www.spacex.com/static/images/backgrounds/starship_feature.webp', caption: 'Starship Flight Test', credit: 'SpaceX' },
    { planet: 'SpaceX', url: 'https://www.spacex.com/static/images/backgrounds/starlink_feature.webp', caption: 'Starlink Deployment', credit: 'SpaceX' },
    { planet: 'SpaceX', url: 'https://www.spacex.com/static/images/backgrounds/eva_feature.webp', caption: 'Extravehicular Activity', credit: 'SpaceX' },
    { planet: 'SpaceX', url: 'https://www.spacex.com/static/images/backgrounds/hls_feature.webp', caption: 'Human Landing System', credit: 'SpaceX' },
    { planet: 'SpaceX', url: 'https://images.unsplash.com/photo-1541185933-ef5d8ed016c2?auto=format&fit=crop&q=80&w=1000', caption: 'SpaceX Rocket on Pad', credit: 'SpaceX' },
    { planet: 'SpaceX', url: 'https://images.unsplash.com/photo-1517976487492-5750f3195933?auto=format&fit=crop&q=80&w=1000', caption: 'Liftoff of Falcon 9', credit: 'SpaceX' },
    { planet: 'SpaceX', url: 'https://images.unsplash.com/photo-1614728263952-84ea206f9c45?auto=format&fit=crop&q=80&w=1000', caption: 'Dragon in Orbit', credit: 'SpaceX' }
];

async function updateSpaceXData() {
    console.log('🚀 Emergency SpaceX Data Overhaul...\n');

    try {
        // 1. Force Clear Gallery
        console.log('🧹 Clearing old gallery items...');
        const { data: existing, error: fetchError } = await supabase.from('galleries').select('id');
        if (!fetchError && existing && existing.length > 0) {
            const ids = existing.map(item => item.id);
            const { error: deleteError } = await supabase.from('galleries').delete().in('id', ids);
            if (deleteError) throw deleteError;
            console.log(`✅ Cleared ${existing.length} items from gallery.`);
        } else {
            console.log('ℹ️ Gallery already empty.');
        }

        // 2. Insert Rockets
        console.log('🚀 Inserting verified SpaceX rocket images...');
        const rockets = [
            { planet: 'SpaceX', url: 'https://images.unsplash.com/photo-1517976487492-5750f3195933?auto=format&fit=crop&q=80&w=1200', caption: 'Falcon 9 Launch Vehicle', credit: 'SpaceX/Unsplash' },
            { planet: 'SpaceX', url: 'https://images.unsplash.com/photo-1541185933-ef5d8ed016c2?auto=format&fit=crop&q=80&w=1200', caption: 'Falcon Heavy Night Launch', credit: 'SpaceX/Unsplash' },
            { planet: 'SpaceX', url: 'https://images.unsplash.com/photo-1614728263952-84ea206f9c45?auto=format&fit=crop&q=80&w=1200', caption: 'Dragon Spacecraft in Orbit', credit: 'NASA/Unsplash' },
            { planet: 'SpaceX', url: 'https://images.unsplash.com/photo-1516849841032-87cbac4d88f7?auto=format&fit=crop&q=80&w=1200', caption: 'Starship System Concept', credit: 'SpaceX/Unsplash' },
            { planet: 'SpaceX', url: 'https://www.spacex.com/static/images/backgrounds/f9_feature.webp', caption: 'Falcon 9 Flight Highlights', credit: 'SpaceX' },
            { planet: 'SpaceX', url: 'https://www.spacex.com/static/images/backgrounds/fh_feature.webp', caption: 'Falcon Heavy Static Fire', credit: 'SpaceX' },
            { planet: 'SpaceX', url: 'https://www.spacex.com/static/images/backgrounds/dragon_feature.webp', caption: 'Dragon Return to Earth', credit: 'SpaceX' },
            { planet: 'SpaceX', url: 'https://www.spacex.com/static/images/backgrounds/starship_feature.webp', caption: 'Starship Prototype Test', credit: 'SpaceX' },
            { planet: 'SpaceX', url: 'https://www.spacex.com/static/images/backgrounds/starlink_feature.webp', caption: 'Starlink Constellation', credit: 'SpaceX' },
            { planet: 'SpaceX', url: 'https://www.spacex.com/static/images/backgrounds/hls_feature.webp', caption: 'Lunar Landing System', credit: 'SpaceX' }
        ];

        const { data: inserted, error: insertError } = await supabase.from('galleries').insert(rockets).select();
        if (insertError) throw insertError;
        console.log(`✅ Successfully inserted ${inserted.length} ROCKET images!`);

        // 3. Update Mars Mission
        console.log('\n🔴 Syncing Mars Mission strategy...');
        await supabase.from('mars_mission').delete().neq('mission_name', '');
        const { error: missionError } = await supabase.from('mars_mission').insert([{
            mission_name: 'Human Multi-Planetary Goal',
            launch_date: '2026-09-01T00:00:00Z',
            description: 'The colonization of Mars to make humanity multi-planetary. One million people by 2050.'
        }]);
        if (missionError) throw missionError;
        console.log('✅ Mars Mission updated.');

        console.log('\n✨ ALL SYSTEMS SYNCED TO SPACEX THEME.');
    } catch (err) {
        console.error('❌ MIGRATION FAILED:', err.message);
    }
}

updateSpaceXData();
