export default function Loading() {
    return (
        <div className="flex h-screen w-full items-center justify-center bg-white">
            <div className="flex flex-col items-center gap-4">
                <div className="h-12 w-12 animate-spin rounded-full border-4 border-emerald-100 border-t-emerald-600"></div>
                <p className="text-sm font-medium text-emerald-800 tracking-widest uppercase">Loading Triphan</p>
            </div>
        </div>
    );
}