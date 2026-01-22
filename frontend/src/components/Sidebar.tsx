"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Users, Package, LogOut, ChevronLeft, ChevronRight } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface SidebarProps {
    collapsed: boolean;
    setCollapsed: (v: boolean) => void;
}

export default function Sidebar({ collapsed, setCollapsed }: SidebarProps) {
    const pathname = usePathname();

    const menuItems = [
        { name: 'Dashboard', icon: LayoutDashboard, href: '/dashboard' },
        { name: 'Categories', icon: Package, href: '/dashboard/categories' },
        { name: 'Dishes', icon: Package, href: '/dashboard/dishes' },
        { name: 'Users', icon: Users, href: '/dashboard/users' },
    ];

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/login';
    };

    return (
        <aside
            className={cn(
                "fixed left-0 top-0 h-screen z-40 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 transition-all duration-300",
                collapsed ? "w-20" : "w-64"
            )}
        >
            <div className="flex flex-col h-full">
                {/* Logo Area */}
                <div className="h-16 flex items-center px-6 border-b border-slate-100 dark:border-slate-800">
                    <div className="w-8 h-8 rounded-lg bg-blue-600 flex-shrink-0 flex items-center justify-center text-white font-bold">
                        A
                    </div>
                    {!collapsed && (
                        <span className="ml-3 font-bold text-xl tracking-tight text-slate-800 dark:text-white">
                            Admin<span className="text-blue-600">Pro</span>
                        </span>
                    )}
                </div>

                {/* Nav items */}
                <nav className="flex-1 py-6 px-3 space-y-2">
                    {menuItems.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={cn(
                                    "flex items-center p-3 rounded-xl transition-all group",
                                    isActive
                                        ? "bg-blue-600 text-white shadow-lg shadow-blue-200 dark:shadow-none"
                                        : "text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-blue-600"
                                )}
                            >
                                <item.icon size={22} className={cn(!collapsed && "mr-4")} />
                                {!collapsed && <span className="font-semibold">{item.name}</span>}
                                {collapsed && (
                                    <div className="absolute left-full ml-4 px-2 py-1 bg-slate-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 whitespace-nowrap z-50 transition-opacity">
                                        {item.name}
                                    </div>
                                )}
                            </Link>
                        );
                    })}
                </nav>

                {/* Bottom area */}
                <div className="p-3 border-t border-slate-100 dark:border-slate-800">
                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center p-3 text-slate-500 dark:text-slate-400 hover:bg-red-50 dark:hover:bg-red-900/10 hover:text-red-600 rounded-xl transition-all"
                    >
                        <LogOut size={22} className={cn(!collapsed && "mr-4")} />
                        {!collapsed && <span className="font-semibold">Logout</span>}
                    </button>

                    <button
                        onClick={() => setCollapsed(!collapsed)}
                        className="mt-4 w-full flex items-center justify-center p-2 text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-all"
                    >
                        {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
                    </button>
                </div>
            </div>
        </aside>
    );
}
