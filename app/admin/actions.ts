'use server';

import { supabaseAdmin } from '@/lib/supabase-admin';
import { revalidatePath } from 'next/cache';

export async function toggleReadStatus(id: string, isRead: boolean) {
    const { error } = await supabaseAdmin
        .from('contacts')
        .update({ is_read: isRead })
        .eq('id', id);

    if (error) console.error(error);
    revalidatePath('/admin');
}

export async function toggleStarStatus(id: string, isStarred: boolean) {
    const { error } = await supabaseAdmin
        .from('contacts')
        .update({ is_starred: isStarred })
        .eq('id', id);

    if (error) console.error(error);
    revalidatePath('/admin');
}

export async function deleteMessage(id: string) {
    const { error } = await supabaseAdmin
        .from('contacts')
        .delete()
        .eq('id', id);

    if (error) console.error(error);
    revalidatePath('/admin');
}