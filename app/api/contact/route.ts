import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function POST(req: Request) {
    try {
        const { name, email, subject, message } = await req.json();
        const { error } = await supabase.from('contacts').insert([{ name, email, subject, message }]);

        if (error) throw error;
        return NextResponse.json({ success: true }, { status: 200 });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to insert data' }, { status: 500 });
    }
}