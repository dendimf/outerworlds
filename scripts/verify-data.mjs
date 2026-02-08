import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://goeoukehwriegdwbnekj.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdvZW91a2Vod3JpZWdkd2JuZWtqIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3MDUxNzk3NywiZXhwIjoyMDg2MDkzOTc3fQ.DWglUWaKUZ2PdrCbggd_I1iZmbxHhH1-QyHTXjoXG98';

const supabase = createClient(supabaseUrl, supabaseKey);

async function verifyData() {
    console.log('🔍 VERIFYING SUPABASE DATA...\n');

    const { data: planets } = await supabase.from('planets').select('id, name, texture_map');
    console.log('🪐 Planets Textures:');
    planets?.forEach(p => console.log(` - ${p.name}: ${p.texture_map}`));

    const { data: gallery } = await supabase.from('galleries').select('caption, url').limit(3);
    console.log('\n🖼️ Gallery (First 3):');
    gallery?.forEach(g => console.log(` - ${g.caption}: ${g.url}`));

    const { data: mission } = await supabase.from('mars_mission').select('mission_name');
    console.log('\n🔴 Mission:');
    mission?.forEach(m => console.log(` - ${m.mission_name}`));
}

verifyData();
