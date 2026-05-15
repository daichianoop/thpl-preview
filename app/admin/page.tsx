import { supabaseAdmin } from '@/lib/supabase-admin';
import AdminInbox from './AdminInbox';

export const revalidate = 0;

export default async function AdminPage({
                                            searchParams,
                                        }: {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
    const params = await searchParams;
    const secret = process.env.ADMIN_SECRET_KEY || 'triphan_admin_2026';

    if (params.key !== secret) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50">
                <div className="rounded-xl border border-red-100 bg-white p-8 text-center shadow-sm">
                    <h1 className="mb-2 text-2xl font-bold text-slate-900">Unauthorized</h1>
                    <p className="text-slate-600">The access key provided is incorrect.</p>
                </div>
            </div>
        );
    }

    // Fetch data including the new columns
    const { data: messages, error } = await supabaseAdmin
        .from('contacts')
        .select('*')
        .order('is_starred', { ascending: false }) // Show starred messages first
        .order('created_at', { ascending: false }); // Then sort by newest

    if (error) {
        return <div className="p-8 text-red-600">Error loading messages: {error.message}</div>;
    }

    // Calculate unread count for the header
    const unreadCount = messages?.filter(m => !m.is_read).length || 0;

    return (
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8 bg-slate-50 min-h-screen">
            <div className="mb-8 flex items-end justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">Admin Dashboard</h1>
                    <p className="mt-2 text-slate-600">Manage your incoming communications.</p>
                </div>
                {unreadCount > 0 && (
                    <div className="rounded-full bg-emerald-100 px-4 py-1.5 text-sm font-semibold text-emerald-700">
                        {unreadCount} Unread
                    </div>
                )}
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <AdminInbox initialMessages={messages || []} />
            </div>
        </div>
    );
}