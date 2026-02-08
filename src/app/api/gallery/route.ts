import { NextResponse } from 'next/server';
import { createServerClient } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

export async function GET() {
    try {
        const supabase = createServerClient();

        const { data, error } = await supabase
            .from('galleries')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) {
            console.error('Supabase error:', error);
            throw error;
        }

        console.log('🔌 Connected to:', process.env.NEXT_PUBLIC_SUPABASE_URL);

        // FAIL-SAFE: Filter out the unwanted 'Crew Dragon' image if it exists
        const filteredData = (data || []).filter((item: any) =>
            !item.caption.toLowerCase().includes('crew dragon') &&
            !item.caption.toLowerCase().includes('planetary society')
        );

        console.log('Gallery data fetched:', data?.length || 0, 'items');
        console.log('Returning:', filteredData.length, 'items (Filtered)');

        return NextResponse.json(filteredData);
    } catch (error) {
        console.error('Error fetching gallery:', error);
        return NextResponse.json(
            { error: 'Failed to fetch gallery' },
            { status: 500 }
        );
    }
}
