export default function AdminSettingsGeneral() {
  return (
    <div className="p-6">
      <div className="mb-6 border-b border-[#E6E9F0] pb-4">
        <h2 className="text-[16px] font-bold text-[#14213D]">General School Information</h2>
        <p className="text-[12px] text-[#8A94A6]">Update your school's basic details and contact information.</p>
      </div>

      <form className="space-y-5 max-w-2xl">
        {/* School Logo & Name */}
        <div className="flex items-center gap-4 mb-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-[#14213D] text-lg font-bold text-white shadow-sm">
            BI
          </div>
          <div>
            <button type="button" className="rounded-lg border border-[#E6E9F0] bg-white px-3 py-1.5 text-[12px] font-semibold text-[#14213D] shadow-sm hover:bg-slate-50">
              Change Logo
            </button>
            <p className="mt-1 text-[10px] text-[#8A94A6]">JPG or PNG. Max 2MB.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-[12px] font-bold text-[#14213D]">School Name</label>
            <input 
              type="text" 
              defaultValue="Meridian Internal College"
              className="h-9 w-full rounded-lg border border-[#E6E9F0] bg-white px-3 text-[13px] text-[#14213D] outline-none transition-all focus:border-[#2F5BEA] focus:ring-2 focus:ring-[#2F5BEA]/20"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-[12px] font-bold text-[#14213D]">School Email</label>
            <input 
              type="email" 
              defaultValue="info@meridian.edu.ng"
              className="h-9 w-full rounded-lg border border-[#E6E9F0] bg-white px-3 text-[13px] text-[#14213D] outline-none transition-all focus:border-[#2F5BEA] focus:ring-2 focus:ring-[#2F5BEA]/20"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-[12px] font-bold text-[#14213D]">Phone Number</label>
            <input 
              type="text" 
              defaultValue="+234 800 123 4567"
              className="h-9 w-full rounded-lg border border-[#E6E9F0] bg-white px-3 text-[13px] text-[#14213D] outline-none transition-all focus:border-[#2F5BEA] focus:ring-2 focus:ring-[#2F5BEA]/20"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-[12px] font-bold text-[#14213D]">Website</label>
            <input 
              type="text" 
              defaultValue="www.meridian.edu.ng"
              className="h-9 w-full rounded-lg border border-[#E6E9F0] bg-white px-3 text-[13px] text-[#14213D] outline-none transition-all focus:border-[#2F5BEA] focus:ring-2 focus:ring-[#2F5BEA]/20"
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-[12px] font-bold text-[#14213D]">School Address</label>
          <textarea 
            rows={2}
            defaultValue="123 Education Way, Lagos, Nigeria"
            className="w-full rounded-lg border border-[#E6E9F0] bg-white px-3 py-2 text-[13px] text-[#14213D] outline-none transition-all focus:border-[#2F5BEA] focus:ring-2 focus:ring-[#2F5BEA]/20"
          ></textarea>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-3 border-t border-[#E6E9F0] pt-5">
          <button type="button" className="rounded-lg border border-[#E6E9F0] bg-white px-4 py-2 text-[12px] font-semibold text-[#5B6475] shadow-sm hover:bg-slate-50">
            Cancel
          </button>
          <button type="submit" className="rounded-lg bg-[#2F5BEA] px-4 py-2 text-[12px] font-bold text-white shadow-sm hover:bg-[#2348c5]">
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}