import React, { useState } from 'react'
import Header from "../ui/Header.jsx";
import Sidebar from "../ui/Sidebar.jsx";

export default function DashboardLayout({children}) {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="relative flex h-screen">
            <div className='relative z-20'>
                <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
            </div>
            <div className="flex flex-col flex-1">
                <main className="overflow-y-auto min-h-0 scrollbar-hide">
                    <div className='sticky top-0 z-10'>
                        <Header onMenuClick={() => setSidebarOpen(true)} />
                    </div>
                    <div className='flex-1 px-3 py-5 md:px-8'>
                        {children}
                    </div>
                </main>
            </div>
        </div>
    )
}
