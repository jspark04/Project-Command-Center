
import Link from 'next/link';
import { Home, Box, Settings, Activity } from 'lucide-react';

export function Sidebar() {
    return (
        <div className="w-64 border-r border-zinc-800 bg-zinc-950 h-screen flex flex-col">
            <div className="p-4 border-b border-zinc-800 flex items-center gap-2">
                <Activity className="w-5 h-5 text-indigo-500" />
                <span className="font-bold text-zinc-100 tracking-tight">Command Center</span>
            </div>

            <div className="flex-1 overflow-y-auto py-4">
                <nav className="px-2 space-y-1">
                    <Link href="/dashboard" className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-zinc-100 bg-zinc-900 rounded-md">
                        <Home className="w-4 h-4" />
                        Dashboard
                    </Link>
                    <div className="pt-4 px-3 text-xs font-semibold text-zinc-500 uppercase tracking-wider">
                        Active Projects
                    </div>
                    {/* Mock Projects for now */}
                    <Link href="#" className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900/50 rounded-md">
                        <Box className="w-4 h-4" />
                        Backyard Fence
                    </Link>
                    <Link href="#" className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900/50 rounded-md">
                        <Box className="w-4 h-4" />
                        Voron 3D Printer
                    </Link>
                </nav>
            </div>

            <div className="p-4 border-t border-zinc-800">
                <Link href="#" className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-zinc-400 hover:text-zinc-100">
                    <Settings className="w-4 h-4" />
                    Settings
                </Link>
            </div>
        </div>
    );
}
