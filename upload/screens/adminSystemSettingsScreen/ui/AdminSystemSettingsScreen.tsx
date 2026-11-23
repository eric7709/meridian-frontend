'use client';

import { useState } from 'react';
import AdminSettingsNav from './AdminSettingsNav';
import AdminSettingsGeneral from './AdminSettingsGeneral';
import AdminSettingsAcademic from './AdminSettingsAcademic';

export default function AdminSystemSettingsScreen() {
  const [activeTab, setActiveTab] = useState('general');

  return (
    <div className="min-h-full font-sans text-slate-800 pb-10">
      <div className="space-y-4">
        
        {/* Header Section */}
        <div className="rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
          <h1 className="text-[24px] font-extrabold tracking-tight text-[#14213D]">
            System Settings
          </h1>
          <p className="mt-1 text-[13px] text-[#5B6475]">
            Manage global configurations, academic sessions, and system preferences.
          </p>
        </div>

        {/* Main Layout: Nav on left, Form on right */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          
          {/* Settings Navigation (Takes 3/12 space) */}
          <div className="lg:col-span-3">
            <AdminSettingsNav activeTab={activeTab} setActiveTab={setActiveTab} />
          </div>

          {/* Settings Content (Takes 9/12 space) */}
          <div className="lg:col-span-9">
            <div className="rounded-xl border border-[#E6E9F0] bg-white shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
              
              {activeTab === 'general' && <AdminSettingsGeneral />}
              {activeTab === 'academic' && <AdminSettingsAcademic />}
              
              {/* Placeholder for other tabs */}
              {(activeTab === 'grading' || activeTab === 'notifications') && (
                <div className="flex h-64 items-center justify-center p-8 text-center text-[#8A94A6]">
                  <p>Settings for this section are coming soon.</p>
                </div>
              )}

            </div>
          </div>

        </div>

      </div>
    </div>
  );
}