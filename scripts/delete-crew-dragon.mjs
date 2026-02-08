import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://goeoukehwriegdwbnekj.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdvZW91a2Vod3JpZWdkd2JuZWtqIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3MDUxNzk3NywiZXhwIjoyMDg2MDkzOTc3fQ.DWglUWaKUZ2PdrCbggd_I1iZmbxHhH1-QyHTXjoXG98';

const supabase = createClient(supabaseUrl, supabaseKey);

async function deleteCrewDragon() {
    console.log('🗑️ Deleting Crew Dragon gallery item...');

    const { error } = await supabase
        .from('gallery')
        .delete()
        .eq('caption', 'Crew Dragon Spacecraft');

    if (error) {
        console.error('❌ Error deleting item:', error.message);
    } else {
        console.log('✅ Successfully deleted "Crew Dragon Spacecraft" from gallery.');
    }
}

deleteCrewDragon();
