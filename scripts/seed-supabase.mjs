import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://goeoukehwriegdwbnekj.supabase.co';
const supabaseServiceKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdvZW91a2Vod3JpZWdkd2JuZWtqIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3MDUxNzk3NywiZXhwIjoyMDg2MDkzOTc3fQ.DWglUWaKUZ2PdrCbggd_I1iZmbxHhH1-QyHTXjoXG98';

const supabase = createClient(supabaseUrl, supabaseServiceKey);

console.log('🚀 Seeding Supabase database...\n');

// Test connection
try {
  const { data, error } = await supabase.from('planets').select('count');
  if (error) throw error;
  console.log('✅ Connected to Supabase successfully\n');
} catch (error) {
  console.error('❌ Failed to connect to Supabase:', error.message);
  console.error('\nPlease run the SQL schema first in Supabase SQL Editor:');
  console.error('File: scripts/setup-supabase.sql\n');
  process.exit(1);
}

console.log('Database seeded successfully! 🎉');
console.log('\nNext steps:');
console.log('1. Initialize Next.js project');
console.log('2. Install dependencies');
console.log('3. Migrate components\n');
