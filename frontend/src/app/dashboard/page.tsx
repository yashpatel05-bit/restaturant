"use client";

import { useEffect, useState } from 'react';
import api from '@/lib/api';
import { Package, Users, TrendingUp, ArrowUpRight } from 'lucide-react';

interface Stats {
    categories_count: number;
    users_count: number;
    dishes_count: number;
}

export default function DashboardPage() {
    const [stats, setStats] = useState<Stats | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await api.get('/dashboard/stats');
                setStats(response.data);
            } catch (err) {
                console.error('Failed to fetch stats');
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    const statCards = [
        {
            title: 'Total Categories',
            value: stats?.categories_count ?? 0,
            icon: Package,
            text: 'text-blue-600',
            lightBg: 'bg-blue-50 dark:bg-blue-900/20'
        },
        {
            title: 'Total Dishes',
            value: stats?.dishes_count ?? 0,
            icon: Package,
            text: 'text-emerald-600',
            lightBg: 'bg-emerald-50 dark:bg-emerald-900/20'
        },
        {
            title: 'Total Users',
            value: stats?.users_count ?? 0,
            icon: Users,
            text: 'text-purple-600',
            lightBg: 'bg-purple-50 dark:bg-purple-900/20'
        },
    ];

    if (loading) return (
        <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
    );

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-slate-800 dark:text-white mt-1">Dashboard Overview</h1>
                <p className="text-slate-500 dark:text-slate-400">Welcome back! Here is what is happening today.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {statCards.map((card, i) => (
                    <div
                        key={i}
                        className="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-800 hover:shadow-md transition-shadow"
                    >
                        <div className="flex items-start justify-between">
                            <div className={`p-4 rounded-2xl ${card.lightBg} ${card.text}`}>
                                <card.icon size={24} />
                            </div>
                            <div className="flex items-center gap-1 text-emerald-500 font-bold text-sm bg-emerald-50 dark:bg-emerald-900/20 px-2 py-1 rounded-lg">
                                <ArrowUpRight size={14} />
                                <span>12%</span>
                            </div>
                        </div>
                        <div className="mt-6">
                            <h3 className="text-slate-500 dark:text-slate-400 font-medium text-sm">{card.title}</h3>
                            <p className="text-3xl font-bold text-slate-800 dark:text-white mt-1">{card.value}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Quick Actions or some other charts could go here */}
            <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-8 text-white relative overflow-hidden shadow-xl shadow-blue-200 dark:shadow-none">
                <div className="relative z-10 max-w-md">
                    <h2 className="text-2xl font-bold">System Status: All Systems Go</h2>
                    <p className="mt-2 text-blue-100">Your server and database are currently optimized and running smoothly. No issues detected in the last 24 hours.</p>
                    <button className="mt-6 bg-white text-blue-600 font-bold px-6 py-2.5 rounded-xl hover:bg-blue-50 transition-colors">
                        View Detailed Log
                    </button>
                </div>
                <div className="absolute top-0 right-0 p-8 opacity-10">
                    <LayoutDashboard size={200} />
                </div>
            </div>
        </div>
    );
}

import { LayoutDashboard } from 'lucide-react';
