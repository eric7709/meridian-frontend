import HelpHeader from './HelpHeader';
import HelpFAQ from './HelpFAQ';
import HelpContact from './HelpContact';
import type { Role } from './HelpHeader';

interface HelpSupportScreenProps {
  role: Role;
}

export default function HelpSupportScreen({ role }: HelpSupportScreenProps) {
  return (
    <div className="min-h-full font-sans text-slate-800">
      <div className="space-y-4">
        
        {/* Header Section */}
        <HelpHeader role={role} />

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          
          {/* FAQ Section takes 2/3 space */}
          <div className="lg:col-span-2">
            <HelpFAQ role={role} />
          </div>

          {/* Contact Section takes 1/3 space */}
          <div className="lg:col-span-1">
            <HelpContact role={role} />
          </div>

        </div>

      </div>
    </div>
  );
}