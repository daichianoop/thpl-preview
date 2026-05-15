import Link from 'next/link';
import { Beaker } from 'lucide-react';

export default function NotFound() {
    return (
        <div className="flex h-[80vh] w-full flex-col items-center justify-center bg-white text-center px-6">
            <Beaker className="h-20 w-20 text-emerald-200 mb-6" />
            <h2 className="text-4xl font-bold text-slate-900 mb-4">404 - Formulation Not Found</h2>
            <p className="text-slate-500 max-w-md mb-8">
                The page you are looking for has been moved or doesn&apos;t exist in our current clinical pipeline.
            </p>
            <Link
                href="/"
                className="rounded-full bg-emerald-600 px-8 py-3 text-sm font-medium text-white transition-colors hover:bg-emerald-700"
            >
                Return to Home
            </Link>
        </div>
    );
}