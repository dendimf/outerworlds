import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function GET() {
    try {
        const { data, error } = await supabase
            .from('mars_mission')
            .select('*')
            .single();

        if (error) throw error;

        return NextResponse.json(data);
    } catch (error) {
        console.error('Error fetching Mars mission:', error);
        return NextResponse.json(
            { error: 'Failed to fetch Mars mission' },
            { status: 500 }
        );
    }
}
