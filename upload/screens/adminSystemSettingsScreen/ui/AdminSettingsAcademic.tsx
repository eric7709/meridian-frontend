export default function AdminSettingsAcademic() {
  return (
    <div className="p-6">
      <div className="mb-6 border-b border-[#E6E9F0] pb-4">
        <h2 className="text-[16px] font-bold text-[#14213D]">Academic Configuration</h2>
        <p className="text-[12px] text-[#8A94A6]">Manage the active session and term settings for the entire school.</p>
      </div>

      <form className="space-y-5 max-w-2xl">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-[12px] font-bold text-[#14213D]">Current Academic Session</label>
            <select className="h-9 w-full rounded-lg border border-[#E6E9F0] bg-white px-3 text-[13px] text-[#14213D] outline-none transition-all focus:border-[#2F5BEA] focus:ring-2 focus:ring-[#2F5BEA]/20">
              <option>2026/2027</option>
              <option>2025/2026</option>
            </select>
          </div>
          <div>
            <label className="mb-1.5 block text-[12px] font-bold text-[#14213D]">Current Active Term</label>
            <select className="h-9 w-full rounded-lg border border-[#E6E9F0] bg-white px-3 text-[13px] text-[#14213D] outline-none transition-all focus:border-[#2F5BEA] focus:ring-2 focus:ring-[#2F5BEA]/20">
              <option>First Term</option>
              <option>Second Term</option>
              <option>Third Term</option>
            </select>
          </div>
        </div>

        <div className="space-y-3 pt-2">
          <label className="flex items-center gap-2.5 cursor-pointer">
            <input type="checkbox" defaultChecked className="h-4 w-4 rounded border-[#C9D1E3] text-[#2F5BEA] focus:ring-[#2F5BEA]" />
            <span className="text-[13px] font-medium text-[#14213D]">Allow Teachers to submit results</span>
          </label>
          
          <label className="flex items-center gap-2.5 cursor-pointer">
            <input type="checkbox" defaultChecked className="h-4 w-4 rounded border-[#C9D1E3] text-[#2F5BEA] focus:ring-[#2F5BEA]" />
            <span className="text-[13px] font-medium text-[#14213D]">Allow Students to view published results</span>
          </label>
          
          <label className="flex items-center gap-2.5 cursor-pointer">
            <input type="checkbox" className="h-4 w-4 rounded border-[#C9D1E3] text-[#2F5BEA] focus:ring-[#2F5BEA]" />
            <span className="text-[13px] font-medium text-[#14213D]">Lock all historical results (Read-only mode)</span>
          </label>
        </div>

        <div className="flex items-center justify-end gap-3 border-t border-[#E6E9F0] pt-5 mt-6">
          <button type="button" className="rounded-lg border border-[#E6E9F0] bg-white px-4 py-2 text-[12px] font-semibold text-[#5B6475] shadow-sm hover:bg-slate-50">
            Cancel
          </button>
          <button type="submit" className="rounded-lg bg-[#2F5BEA] px-4 py-2 text-[12px] font-bold text-white shadow-sm hover:bg-[#2348c5]">
            Update Academic Settings
          </button>
        </div>
      </form>
    </div>
  );
}