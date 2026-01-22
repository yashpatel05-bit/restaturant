"use client";

import { Users as UsersIcon, UserPlus, Search } from 'lucide-react';

export default function UsersPage() {
    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-slate-800 dark:text-white">User Management</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">Manage users, roles and permissions here.</p>
                </div>
                <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-2.5 rounded-xl transition-all shadow-lg shadow-blue-200 dark:shadow-none">
                    <UserPlus size={18} />
                    <span>Invite User</span>
                </button>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 text-center space-y-4">
                <div className="mx-auto w-16 h-16 bg-slate-50 dark:bg-slate-800 rounded-2xl flex items-center justify-center text-slate-400">
                    <UsersIcon size={32} />
                </div>
                <div className="max-w-xs mx-auto">
                    <h2 className="text-xl font-bold text-slate-800 dark:text-white">Under Construction</h2>
                    <p className="text-slate-500 dark:text-slate-400 mt-2 text-sm">
                        We are currently building the user management module. Check back soon for more updates!
                    </p>
                </div>
                <div className="pt-4 max-w-sm mx-auto">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input
                            disabled
                            type="text"
                            className="w-full pl-11 pr-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl text-sm opacity-50 cursor-not-allowed"
                            placeholder="Search functionality coming soon..."
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
