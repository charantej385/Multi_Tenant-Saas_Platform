import React from 'react';
import Sidebar from '../components/Sidebar.jsx';
import Navbar from '../components/Navbar.jsx';

const MainLayout = ({ children, pageTitle }) => {
    return (
        <div className="flex h-screen bg-slate-50 overflow-hidden font-sans">
            {/* Fixed Sidebar — 240px */}
            <Sidebar />

            {/* Main Content — offset by sidebar width */}
            <div className="flex-1 flex flex-col overflow-hidden ml-60">
                <Navbar pageTitle={pageTitle} />

                {/* Scrollable Content Area */}
                <main className="flex-1 overflow-y-auto overflow-x-hidden">
                    <div className="animate-fade-in">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default MainLayout;