import { createClient } from '@supabase/supabase-js';

// Supabase credentials
const supabaseUrl = 'https://goeoukehwriegdwbnekj.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdvZW91a2Vod3JpZWdkd2JuZWtqIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3MDUxNzk3NywiZXhwIjoyMDg2MDkzOTc3fQ.DWglUWaKUZ2PdrCbggd_I1iZmbxHhH1-QyHTXjoXG98';

const supabase = createClient(supabaseUrl, supabaseKey);

async function updateMarsMission() {
    console.log('🚀 Updating Mars Mission data...\n');

    // First, add the column if it doesn't exist (via SQL)
    // For this script, we'll just try to insert and handle errors

    const missionData = {
        mission_name: 'Mars 2026',
        launch_date: '2026-09-01T00:00:00Z',
        description: 'SpaceX is officially targeting late 2026 for its first uncrewed Starship missions to Mars, aiming to take advantage of the favorable orbital alignment.'
    };

    // Clean up existing mission data
    await supabase.from('mars_mission').delete().neq('mission_name', '');

    const { data, error } = await supabase
        .from('mars_mission')
        .insert([missionData])
        .select();

    if (error) {
        console.error('❌ Error updating Mars Mission:', error);
        return;
    }

    console.log('✅ Mars Mission data updated successfully!');
    console.log(data);
}

updateMarsMission();
