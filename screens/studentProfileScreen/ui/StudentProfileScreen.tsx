import ProfileHeader from './ProfileHeader';
import ProfileIdCard from './ProfileIdCard';
import ProfileDetails from './ProfileDetails';
import ProfileTermAverages from './ProfileTermAverages';

export default function StudentProfileScreen() {
  return (
    <div className="min-h-full font-sans text-slate-800">
      <div className=" space-y-4">
        
        {/* 1. Header Section (Floating White Card) */}
        <ProfileHeader />

        {/* 2. Main Content Grid */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          
          {/* Left Column: ID Card */}
          <div className="lg:col-span-4">
            <ProfileIdCard />
          </div>

          {/* Right Column: Details & Averages */}
          <div className="space-y-4 lg:col-span-8">
            <ProfileDetails />
            <ProfileTermAverages />
          </div>

        </div>

      </div>
    </div>
  );
}