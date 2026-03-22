import { Head, Link } from '@inertiajs/react';
import StudentChart from '@/Components/StudentChart'; // <--- 1. Import your component

export default function Welcome({ auth }) {
    return (
        <>
            <Head title="Welcome to DataViz" />
            <div className="bg-gray-50 text-black/50 min-h-screen">
                {/* Navigation Header */}
                <nav className="flex justify-end p-6">
                    {auth.user ? (
                        <Link href={route('dashboard')} className="rounded-md px-3 py-2 text-black ring-1 ring-transparent transition hover:text-black/70 focus:outline-none focus-visible:ring-[#FF2D20]">
                            Dashboard
                        </Link>
                    ) : (
                        <>
                           
                        </>
                    )}
                </nav>

                <main className="max-w-7xl mx-auto px-6 pb-12">
                    <header className="py-10 text-center">
                        <h1 className="text-4xl font-bold text-gray-900">Student Analytics Portal</h1>
                        <p className="mt-4 text-lg text-gray-600">Visualization of academic performance data.</p>
                    </header>

                    {/* 2. Place your Chart Component here */}
                    <div className="mt-6">
                        <StudentChart />
                    </div>
                </main>
            </div>
        </>
    );
}