'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Trash2, CheckSquare, Square, Activity } from 'lucide-react';
import { toggleReadStatus, toggleStarStatus, deleteMessage } from './actions';

type Message = {
    id: string;
    name: string;
    email: string;
    subject: string | null;
    message: string;
    created_at: string;
    is_read: boolean;
    is_starred: boolean;
};

// Subtle background dots
const DotPattern = () => (
    <svg width="40" height="40" viewBox="0 0 40 40" className="absolute right-4 bottom-4 opacity-[0.03] pointer-events-none">
        <pattern id="dots" x="0" y="0" width="8" height="8" patternUnits="userSpaceOnUse">
            <circle fill="#0f172a" cx="2" cy="2" r="1"></circle>
        </pattern>
        <rect x="0" y="0" width="100%" height="100%" fill="url(#dots)"></rect>
    </svg>
);

export default function AdminInbox({ initialMessages }: { initialMessages: Message[] }) {
    const [messages, setMessages] = useState<Message[]>(initialMessages);

    const handleToggleRead = async (id: string, currentStatus: boolean) => {
        setMessages(msgs => msgs.map(m => m.id === id ? { ...m, is_read: !currentStatus } : m));
        await toggleReadStatus(id, !currentStatus);
    };

    const handleToggleStar = async (id: string, currentStatus: boolean) => {
        setMessages(msgs => msgs.map(m => m.id === id ? { ...m, is_starred: !currentStatus } : m));
        await toggleStarStatus(id, !currentStatus);
    };

    const handleDelete = async (id: string) => {
        setMessages(msgs => msgs.filter(m => m.id !== id));
        await deleteMessage(id);
    };

    if (messages.length === 0) {
        return <div className="p-12 text-center text-slate-500 font-medium">Inbox is empty. All communications processed.</div>;
    }

    return (
        <div className="space-y-4 p-4 bg-slate-50/50">
            <AnimatePresence mode="popLayout">
                {messages.map((msg) => (
                    <motion.div
                        key={msg.id}
                        layout
                        initial={{ opacity: 0, y: 10, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, x: -40, scale: 0.95, transition: { duration: 0.2 } }}
                        className={`relative group flex flex-col sm:flex-row gap-4 p-5 md:p-6 bg-white rounded-2xl border shadow-sm transition-all overflow-hidden ${
                            msg.is_read ? 'border-slate-200 bg-slate-50/30 opacity-75' : 'border-emerald-100 hover:shadow-md'
                        }`}
                    >
                        {/* Vertical Teal Bar */}
                        <div className={`absolute left-0 top-0 bottom-0 w-1.5 transition-colors ${
                            msg.is_read ? 'bg-slate-200' : 'bg-gradient-to-b from-teal-400 to-emerald-600'
                        }`}></div>

                        <DotPattern />

                        {/* Content Body */}
                        <div className="flex-1 min-w-0 z-10 flex flex-col justify-center pl-2">

                            {/* Header: Name and Date */}
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2 gap-3">
                                <div className="flex items-center gap-2">
                                    <h3 className={`text-lg font-bold tracking-tight ${msg.is_read ? 'text-slate-600' : 'text-slate-900'}`}>
                                        {msg.name}
                                    </h3>
                                    {/* Simple Unread Indicator Dot */}
                                    {!msg.is_read && (
                                        <span className="w-2 h-2 rounded-full bg-teal-500 shadow-[0_0_4px_rgba(20,184,166,0.5)]"></span>
                                    )}
                                </div>

                                <div className="text-xs font-medium text-slate-400 whitespace-nowrap">
                                    {new Date(msg.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                                    <span className="mx-2">•</span>
                                    {new Date(msg.created_at).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                                </div>
                            </div>

                            {/* Email */}
                            <a href={`mailto:${msg.email}`} className="text-sm font-semibold text-teal-600 hover:text-teal-700 transition-colors w-fit mb-3">
                                {msg.email}
                            </a>

                            {/* Message Content */}
                            <div className="space-y-2">
                                {msg.subject && (
                                    <div className="flex items-center gap-2">
                                        <Activity className={`w-4 h-4 shrink-0 ${msg.is_read ? 'text-slate-400' : 'text-teal-500'}`} />
                                        <p className={`text-sm font-semibold ${msg.is_read ? 'text-slate-600' : 'text-slate-800'}`}>
                                            {msg.subject}
                                        </p>
                                    </div>
                                )}
                                <p className={`text-sm leading-relaxed ${msg.is_read ? 'text-slate-500' : 'text-slate-600'}`}>
                                    {msg.message}
                                </p>
                            </div>
                        </div>

                        {/* Action Icons (Horizontal on the Right) */}
                        <div className="flex items-start justify-end gap-1.5 shrink-0 z-10 sm:pl-4 mt-4 sm:mt-0">
                            <button
                                onClick={() => handleToggleStar(msg.id, msg.is_starred)}
                                className="p-2 rounded-lg transition-all hover:bg-teal-50"
                            >
                                <Star className={`h-5 w-5 transition-all ${
                                    msg.is_starred
                                        ? 'fill-teal-400 text-teal-400 drop-shadow-[0_0_4px_rgba(45,212,191,0.5)]'
                                        : 'text-slate-300 hover:text-teal-500'
                                }`} />
                            </button>

                            <button
                                onClick={() => handleToggleRead(msg.id, msg.is_read)}
                                className="p-2 rounded-lg transition-all hover:bg-slate-100"
                                title={msg.is_read ? "Mark as unread" : "Mark as read"}
                            >
                                {msg.is_read ? (
                                    <CheckSquare className="h-5 w-5 text-slate-400" />
                                ) : (
                                    <Square className="h-5 w-5 text-slate-300 hover:text-emerald-500" />
                                )}
                            </button>

                            <button
                                onClick={() => handleDelete(msg.id)}
                                className="p-2 rounded-lg transition-all hover:bg-red-50"
                                title="Delete message"
                            >
                                <Trash2 className="h-5 w-5 text-slate-300 hover:text-red-500" />
                            </button>
                        </div>

                    </motion.div>
                ))}
            </AnimatePresence>
        </div>
    );
}