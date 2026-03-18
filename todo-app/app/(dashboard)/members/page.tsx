import { Users } from 'lucide-react';

export default function MembersPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900">Members</h1>
      <p className="mt-1 text-slate-500">View and manage team members.</p>

      <div className="mt-10 flex flex-col items-center justify-center py-20 text-center">
        <div className="w-14 h-14 bg-slate-100 rounded-2xl flex items-center justify-center mb-4">
          <Users size={24} className="text-slate-400" />
        </div>
        <p className="text-sm font-semibold text-slate-600">No members yet</p>
        <p className="text-xs text-slate-400 mt-1">Invite people to collaborate.</p>
      </div>
    </div>
  );
}
