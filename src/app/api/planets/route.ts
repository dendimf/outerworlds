import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

export async function GET() {
    try {
        const { data, error } = await supabase
            .from('planets')
            .select('*')
            .order('order', { ascending: true });

        if (error) throw error;

        return NextResponse.json(data);
    } catch (error) {
        console.error('Error fetching planets:', error);
        return NextResponse.json(
            { error: 'Failed to fetch planets' },
            { status: 500 }
        );
    }
}
