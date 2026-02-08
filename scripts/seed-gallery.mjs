import { createClient } from '@supabase/supabase-js';

// Supabase credentials (from .env.local)
const supabaseUrl = 'https://goeoukehwriegdwbnekj.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdvZW91a2Vod3JpZWdkd2JuZWtqIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3MDUxNzk3NywiZXhwIjoyMDg2MDkzOTc3fQ.DWglUWaKUZ2PdrCbggd_I1iZmbxHhH1-QyHTXjoXG98';

const supabase = createClient(supabaseUrl, supabaseKey);

const galleryImages = [
    { planet: 'Earth', url: 'https://upload.wikimedia.org/wikipedia/commons/9/97/The_Earth_seen_from_Apollo_17.jpg', caption: 'The Blue Marble - Earth from Apollo 17', credit: 'NASA/Apollo 17' },
    { planet: 'Mars', url: 'https://upload.wikimedia.org/wikipedia/commons/0/02/OSIRIS_Mars_true_color.jpg', caption: 'Mars in True Color', credit: 'ESA/OSIRIS' },
    { planet: 'Jupiter', url: 'https://upload.wikimedia.org/wikipedia/commons/2/2b/Jupiter_and_its_shrunken_Great_Red_Spot.jpg', caption: 'Jupiter and the Great Red Spot', credit: 'NASA/Hubble' },
    { planet: 'Saturn', url: 'https://upload.wikimedia.org/wikipedia/commons/c/c7/Saturn_during_Equinox.jpg', caption: 'Saturn During Equinox', credit: 'NASA/Cassini' },
    { planet: 'Neptune', url: 'https://upload.wikimedia.org/wikipedia/commons/6/63/Neptune_-_Voyager_2_%2829347980845%29_flatten_crop.jpg', caption: 'Neptune from Voyager 2', credit: 'NASA/Voyager 2' },
    { planet: 'Mercury', url: 'https://upload.wikimedia.org/wikipedia/commons/d/d9/Mercury_in_color_-_Prockter07-edit1.jpg', caption: 'Mercury in Enhanced Color', credit: 'NASA/MESSENGER' },
    { planet: 'Venus', url: 'https://upload.wikimedia.org/wikipedia/commons/e/e5/Venus-real_color.jpg', caption: 'Venus in Real Color', credit: 'NASA/JPL' },
    { planet: 'Uranus', url: 'https://upload.wikimedia.org/wikipedia/commons/3/3d/Uranus2.jpg', caption: 'Uranus from Voyager 2', credit: 'NASA/Voyager 2' },
    { planet: 'Mars', url: 'https://upload.wikimedia.org/wikipedia/commons/f/f3/Mars_Valles_Marineris.jpeg', caption: 'Valles Marineris on Mars', credit: 'NASA/Viking' },
    { planet: 'Jupiter', url: 'https://upload.wikimedia.org/wikipedia/commons/e/e2/Jupiter.jpg', caption: 'Jupiter Cloud Bands', credit: 'NASA/Cassini' }
];

async function seedGallery() {
    console.log('🖼️  Inserting gallery images...\n');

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

    console.log(`✅ Successfully inserted ${data.length} gallery images!\n`);
    data.forEach((item, index) => {
        console.log(`${index + 1}. ${item.planet}: ${item.caption}`);
    });
}

async function main() {
    console.log('🚀 Seeding gallery data...\n');

    try {
        await seedGallery();
        console.log('\n🎉 Gallery seeding complete!');
    } catch (error) {
        console.error('\n❌ Error:', error);
        process.exit(1);
    }
}

main();

