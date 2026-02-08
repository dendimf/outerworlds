import { createClient } from '@supabase/supabase-js';

// Supabase credentials
const supabaseUrl = 'https://goeoukehwriegdwbnekj.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdvZW91a2Vod3JpZWdkd2JuZWtqIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3MDUxNzk3NywiZXhwIjoyMDg2MDkzOTc3fQ.DWglUWaKUZ2PdrCbggd_I1iZmbxHhH1-QyHTXjoXG98';

const supabase = createClient(supabaseUrl, supabaseKey);

const planetTextures = [
    { id: 'mercury', texture: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Mercury_in_color_-_Prockter07_centered.jpg/1024px-Mercury_in_color_-_Prockter07_centered.jpg' },
    { id: 'venus', texture: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Cylindrical_Map_of_Venus.jpg/1024px-Cylindrical_Map_of_Venus.jpg' },
    { id: 'earth', texture: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/83/Equirectangular_projection_SW.jpg/1024px-Equirectangular_projection_SW.jpg' },
    { id: 'mars', texture: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/02/OSIRIS_Mars_true_color.jpg/1024px-OSIRIS_Mars_true_color.jpg' },
    { id: 'jupiter', texture: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e2/Jupiter.jpg/1024px-Jupiter.jpg' },
    { id: 'saturn', texture: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1c/Solarsystemscope_texture_2k_saturn.jpg/1024px-Solarsystemscope_texture_2k_saturn.jpg' },
    { id: 'uranus', texture: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Solarsystemscope_texture_2k_uranus.jpg/1024px-Solarsystemscope_texture_2k_uranus.jpg' },
    { id: 'neptune', texture: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Solarsystemscope_texture_2k_neptune.jpg/1024px-Solarsystemscope_texture_2k_neptune.jpg' }
];

async function updatePlanetTextures() {
    console.log('🌍 Updating Planet Textures in Supabase...');

    for (const item of planetTextures) {
        const { error } = await supabase
            .from('planets')
            .update({ texture_map: item.texture })
            .eq('id', item.id);

        if (error) console.error(`❌ Failed to update ${item.id}:`, error.message);
        else console.log(`✅ Updated ${item.id} texture URL.`);
    }

    console.log('\n✨ Texture update complete!');
}

updatePlanetTextures();
