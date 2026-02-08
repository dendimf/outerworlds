import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://goeoukehwriegdwbnekj.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdvZW91a2Vod3JpZWdkd2JuZWtqIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3MDUxNzk3NywiZXhwIjoyMDg2MDkzOTc3fQ.DWglUWaKUZ2PdrCbggd_I1iZmbxHhH1-QyHTXjoXG98';

const supabase = createClient(supabaseUrl, supabaseKey);

async function forceDelete() {
    console.log('🔥 FORCE DELETING Crew Dragon...');

    // 1. Delete by Caption
    const { count, error } = await supabase
        .from('gallery')
        .delete({ count: 'exact' })
        .ilike('caption', '%Crew Dragon%');

    if (error) {
        console.error('❌ Error:', error.message);
    } else {
        console.log(`✅ Deleted ${count} rows matching "Crew Dragon"`);
    }

    // 2. Delete by URL just in case
    const { count: count2, error: error2 } = await supabase
        .from('gallery')
        .delete({ count: 'exact' })
        .ilike('url', '%futurecdn%');

    if (error2) console.error('❌ Error deleting by URL:', error2.message);
    else if (count2 > 0) console.log(`✅ Deleted ${count2} rows by URL match`);

    console.log('🏁 Force delete complete.');
}

forceDelete();
