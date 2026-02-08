import { createClient } from '@supabase/supabase-js';

// Supabase credentials (from .env.local)
const supabaseUrl = 'https://goeoukehwriegdwbnekj.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdvZW91a2Vod3JpZWdkd2JuZWtqIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3MDUxNzk3NywiZXhwIjoyMDg2MDkzOTc3fQ.DWglUWaKUZ2PdrCbggd_I1iZmbxHhH1-QyHTXjoXG98';

const supabase = createClient(supabaseUrl, supabaseKey);

// SpaceX ROCKET MISSION IMAGES - USER-SELECTED URLS!
const galleryImages = [
    {
        planet: 'Falcon 9',
        url: 'https://images.unsplash.com/photo-1516849841032-87cbac4d88f7?w=1600&q=90',
        caption: 'Falcon 9 Launch - Starlink Mission',
        credit: 'SpaceX/Unsplash'
    },
    {
        planet: 'Falcon Heavy',
        url: 'https://images.unsplash.com/photo-1518364538800-6bae3c2ea0f2?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        caption: 'Falcon Heavy Launch',
        credit: 'SpaceX/Unsplash'
    },
    {
        planet: 'Starship',
        url: 'https://images.unsplash.com/photo-1658150691365-cf67cb7fca7d?q=80&w=689&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        caption: 'Starship on Launch Pad',
        credit: 'SpaceX/Unsplash'
    },
    // Crew Dragon Removed by User Request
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
        url: 'https://images.unsplash.com/photo-1457364887197-9150188c107b?w=1600&q=90',
        caption: 'Falcon 9 First Stage Landing',
        credit: 'SpaceX/Unsplash'
    },
    {
        planet: 'Dragon',
        url: 'https://images.unsplash.com/photo-1446776877081-d282a0f896e2?w=1600&q=90',
        caption: 'Dragon Docked to ISS',
        credit: 'NASA/Unsplash'
    }
];

async function seedGallery() {
    console.log('🚀 Inserting SpaceX ROCKET gallery images...\n');

    // First, check if gallery already has data
    const { data: existing, error: checkError } = await supabase
        .from('galleries')
        .select('*')
        .limit(1);

    if (checkError) {
        console.error('❌ Error checking gallery:', checkError.message);
        return;
    }

    if (existing && existing.length > 0) {
        console.log('ℹ️  Gallery already has data. Deleting old entries...');
        const { error: deleteError } = await supabase
            .from('galleries')
            .delete()
            .neq('id', '00000000-0000-0000-0000-000000000000'); // Delete all

        if (deleteError) {
            console.error('❌ Error deleting old gallery:', deleteError.message);
            return;
        }
    }

    // Insert new gallery images
    const { data, error } = await supabase
        .from('galleries')
        .insert(galleryImages)
        .select();

    if (error) {
        console.error('❌ Error inserting gallery images:', error.message);
        return;
    }

    console.log(`✅ Successfully inserted ${data.length} SpaceX ROCKET gallery images!\n`);
    data.forEach((item, index) => {
        console.log(`${index + 1}. ${item.planet}: ${item.caption}`);
    });
}

async function main() {
    console.log('🚀 Seeding SpaceX ROCKET gallery data...\n');

    try {
        await seedGallery();
        console.log('\n🎉 SpaceX ROCKET gallery seeding complete!');
    } catch (error) {
        console.error('\n❌ Error:', error);
        process.exit(1);
    }
}

main();
