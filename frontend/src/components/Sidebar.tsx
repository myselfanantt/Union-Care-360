import Link from "next/link";
import { useRouter } from "next/navigation";
import { LayoutDashboard, MessageSquareWarning, BarChart3, Settings, Users, LogOut } from "lucide-react";

export default function Sidebar() {
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    router.push("/login");
  };

  return (
    <aside className="w-64 h-screen bg-slate-900 text-slate-300 flex flex-col fixed left-0 top-0">
      <div className="p-6">
        <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
          <MessageSquareWarning className="h-6 w-6 text-blue-500" />
          UnionCare 360
        </h1>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-2">
        <Link href="/" className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-slate-800 transition-colors">
          <LayoutDashboard className="h-5 w-5" />
          Dashboard
        </Link>
        <Link href="/complaints" className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-slate-800 hover:text-white transition-colors">
          <MessageSquareWarning className="h-5 w-5" />
          Complaints
        </Link>
        <Link href="/customers" className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-slate-800 hover:text-white transition-colors">
          <Users className="h-5 w-5" />
          Customers
        </Link>
        <Link href="/analytics" className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-slate-800 hover:text-white transition-colors">
          <BarChart3 className="h-5 w-5" />
          Analytics
        </Link>
      </nav>

      <div className="p-4 border-t border-slate-800">
        <button className="flex items-center gap-3 px-3 py-2.5 w-full rounded-lg hover:bg-slate-800 hover:text-white transition-colors text-left">
          <Settings className="h-5 w-5" />
          Settings
        </button>
        <button onClick={handleLogout} className="flex items-center gap-3 px-3 py-2.5 w-full rounded-lg hover:bg-red-900/30 text-red-400 hover:text-red-300 transition-colors text-left mt-2">
          <LogOut className="h-5 w-5" />
          Log Out
        </button>
      </div>
    </aside>
  );
}
