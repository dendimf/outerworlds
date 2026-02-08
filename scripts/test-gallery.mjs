import { createClient } from '@supabase/supabase-js';

// Supabase credentials
const supabaseUrl = 'https://goeoukehwriegdwbnekj.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdvZW91a2Vod3JpZWdkd2JuZWtqIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3MDUxNzk3NywiZXhwIjoyMDg2MDkzOTc3fQ.DWglUWaKUZ2PdrCbggd_I1iZmbxHhH1-QyHTXjoXG98';

const supabase = createClient(supabaseUrl, supabaseKey);

async function testGallery() {
    console.log('🧪 Testing gallery data fetch from Supabase...\n');

    const { data, error } = await supabase
        .from('galleries')
        .select('*');

    if (error) {
        console.error('❌ Error:', error);
        return;
    }

    console.log(`✅ Found ${data.length} gallery items:\n`);
    data.forEach((item, index) => {
        console.log(`${index + 1}. ${item.planet}: ${item.caption}`);
        console.log(`   URL: ${item.url}`);
        console.log(`   Credit: ${item.credit}\n`);
    });
}

testGallery();
