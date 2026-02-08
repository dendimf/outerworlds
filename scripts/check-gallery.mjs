import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://goeoukehwriegdwbnekj.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdvZW91a2Vod3JpZWdkd2JuZWtqIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3MDUxNzk3NywiZXhwIjoyMDg2MDkzOTc3fQ.DWglUWaKUZ2PdrCbggd_I1iZmbxHhH1-QyHTXjoXG98';

const supabase = createClient(supabaseUrl, supabaseKey);

async function checkGallery() {
    console.log('🔍 Checking gallery table...');

    const { data, error } = await supabase
        .from('galleries')
        .select('id, planet, caption, credit, created_at')
        .order('created_at', { ascending: false });

    if (error) {
        console.error('❌ Error:', error.message);
        return;
    }

    console.log(`✅ Found ${data.length} entries:`);
    data.forEach((item, i) => {
        console.log(`${i + 1}. [${item.created_at}] ${item.planet}: "${item.caption}" (Credit: ${item.credit})`);
    });
}

checkGallery();
