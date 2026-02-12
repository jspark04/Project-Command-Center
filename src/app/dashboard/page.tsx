
'use client';

import { useState } from 'react';
import { processEmailAction } from '@/app/actions'; // Server Action
import { Play, Sparkles, Loader2, Mail, CheckCircle, AlertCircle } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Helper for classes
function cn(...inputs: any[]) {
    return twMerge(clsx(inputs));
}

export default function DashboardPage() {
    const [isProcessing, setIsProcessing] = useState(false);
    const [logs, setLogs] = useState<any[]>([]);

    // Mock Email Templates
    const mockEmails = [
        {
            label: "Fence Quote (High)",
            text: "Hi John, thanks for the inquiry. We can do the cedar fence for $5,200. Earliest start is next Tuesday. Let me know. - Bob, FenceCo"
        },
        {
            label: "Printer Parts (Question)",
            text: "Regarding your order #1234: The motors are out of stock. Do you want to swap for the LDO motors (+$20) or wait? Best, 3DWorld"
        },
        {
            label: "Venue Reply (Good)",
            text: "Great news! We can lock in the date for $3,500 if you book by Friday. This includes the catering package. Cheers, Sarah"
        }
    ];

    const handleSimulate = async (text: string) => {
        setIsProcessing(true);
        const id = Date.now();

        // Add pending log
        setLogs(prev => [{ id, type: 'pending', text, status: 'Processing...' }, ...prev]);

        try {
            const result = await processEmailAction(text); // Call Server Action

            if (result.success) {
                setLogs(prev => prev.map(log =>
                    log.id === id ? { ...log, type: 'success', status: 'Parsed', data: result.data } : log
                ));
            } else {
                setLogs(prev => prev.map(log =>
                    log.id === id ? { ...log, type: 'error', status: 'Failed' } : log
                ));
            }
        } catch (e) {
            setLogs(prev => prev.map(log =>
                log.id === id ? { ...log, type: 'error', status: 'Error' } : log
            ));
        } finally {
            setIsProcessing(false);
        }
    };

    return (
        <div className="p-8 space-y-8">
            <header>
                <h1 className="text-3xl font-bold tracking-tight text-white mb-2">My Command Center</h1>
                <p className="text-zinc-400">Manage your agents and projects from here.</p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* Simulation Panel */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 shadow-sm">
                        <div className="flex items-center gap-2 mb-4">
                            <Sparkles className="w-5 h-5 text-amber-500" />
                            <h2 className="text-lg font-semibold text-white">Simulate Incoming Email</h2>
                        </div>
                        <p className="text-sm text-zinc-400 mb-4">
                            Trigger the "Ingest Email" agent flow with mock data to test parsing logic.
                        </p>
                        <div className="space-y-3">
                            {mockEmails.map((email, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => handleSimulate(email.text)}
                                    disabled={isProcessing}
                                    className="w-full flex items-center justify-between p-3 rounded-lg border border-zinc-700 bg-zinc-800 hover:bg-zinc-700 hover:border-zinc-600 transition-all text-left group"
                                >
                                    <div>
                                        <div className="text-sm font-medium text-zinc-200">{email.label}</div>
                                        <div className="text-xs text-zinc-500 line-clamp-1 group-hover:text-zinc-400">"{email.text}"</div>
                                    </div>
                                    <Play className="w-4 h-4 text-zinc-500 group-hover:text-emerald-400" />
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Live Feed / Logs */}
                <div className="lg:col-span-2">
                    <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden shadow-sm min-h-[500px] flex flex-col">
                        <div className="p-4 border-b border-zinc-800 flex items-center justify-between">
                            <h2 className="text-lg font-semibold text-white">Recent Agent Activity</h2>
                            <span className="text-xs font-mono text-zinc-500">LIVE FEED</span>
                        </div>

                        <div className="flex-1 overflow-y-auto p-4 space-y-4">
                            {logs.length === 0 && (
                                <div className="flex flex-col items-center justify-center h-full text-zinc-500 space-y-2 opacity-50">
                                    <Mail className="w-12 h-12" />
                                    <p>No activity yet. Simulate an email to start.</p>
                                </div>
                            )}

                            {logs.map((log) => (
                                <div key={log.id} className="animate-in fade-in slide-in-from-top-2 duration-300">
                                    <div className={cn(
                                        "rounded-lg border p-4",
                                        log.type === 'pending' && "border-blue-900/50 bg-blue-900/10",
                                        log.type === 'success' && "border-emerald-900/50 bg-emerald-900/10",
                                        log.type === 'error' && "border-red-900/50 bg-red-900/10",
                                    )}>
                                        <div className="flex items-start justify-between mb-2">
                                            <div className="flex items-center gap-2">
                                                {log.type === 'pending' && <Loader2 className="w-4 h-4 text-blue-400 animate-spin" />}
                                                {log.type === 'success' && <CheckCircle className="w-4 h-4 text-emerald-400" />}
                                                {log.type === 'error' && <AlertCircle className="w-4 h-4 text-red-400" />}
                                                <span className={cn(
                                                    "text-sm font-medium",
                                                    log.type === 'pending' && "text-blue-400",
                                                    log.type === 'success' && "text-emerald-400",
                                                    log.type === 'error' && "text-red-400",
                                                )}>{log.status}</span>
                                            </div>
                                            <span className="text-xs text-zinc-600 font-mono">
                                                {new Date(log.id).toLocaleTimeString()}
                                            </span>
                                        </div>

                                        <div className="text-sm text-zinc-300 mb-3 pl-6 border-l-2 border-zinc-800 italic">
                                            "{log.text}"
                                        </div>

                                        {log.data && (
                                            <div className="ml-6 bg-zinc-950 rounded border border-zinc-800 p-3 font-mono text-xs overflow-x-auto">
                                                <div className="grid grid-cols-2 gap-x-4 gap-y-1">
                                                    <span className="text-zinc-500">Vendor:</span>
                                                    <span className="text-zinc-200">{log.data.vendorName}</span>

                                                    <span className="text-zinc-500">Price:</span>
                                                    <span className="text-zinc-200">{log.data.price ? `$${log.data.price}` : '-'}</span>

                                                    <span className="text-zinc-500">Sentiment:</span>
                                                    <span className={cn(
                                                        log.data.sentiment === 'Positive' && "text-emerald-400",
                                                        log.data.sentiment === 'Negative' && "text-red-400",
                                                        log.data.sentiment === 'Urgent' && "text-orange-400",
                                                        "text-zinc-200"
                                                    )}>{log.data.sentiment}</span>

                                                    <span className="text-zinc-500">Actions:</span>
                                                    <span className="text-zinc-200">{log.data.actionNeeded ? 'REQUIRED' : 'None'}</span>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
