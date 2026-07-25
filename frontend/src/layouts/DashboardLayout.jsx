import {
    LayoutDashboard,
    ListChecks,
    Package,
    BarChart3,
    Trophy,
    Users,
    LogOut,
    Cat,
} from "lucide-react";

import { Link, useNavigate } from "react-router-dom";

function DashboardLayout({ children }) {
    const navigate = useNavigate();

    const handleLogout = () => {

        const confirmLogout =
            window.confirm(
                "Yakin ingin logout?"
            );

        if (!confirmLogout) return;

        localStorage.removeItem(
            "token"
        );

        localStorage.removeItem(
            "user"
        );

        navigate("/");

    };

    return (
        <div className="min-h-screen flex bg-slate-100">

            {/* SIDEBAR */}
            <aside className="w-64 bg-slate-900 text-white flex flex-col">

                <div className="p-6 border-b border-slate-800">

                    <div className="flex items-center gap-3">

                        <Cat size={32} />

                        <div>
                            <h1 className="font-bold">
                                CAT FOOD
                            </h1>

                            <p className="text-xs text-slate-400">
                                TOPSIS System
                            </p>
                        </div>

                    </div>

                </div>

                <nav className="flex-1 p-4 space-y-2">

                    <Link
                        to="/dashboard"
                        className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-800"
                    >
                        <LayoutDashboard size={18} />
                        Dashboard
                    </Link>

                    <Link
                        to="/criteria"
                        className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-800"
                    >
                        <ListChecks size={18} />
                        Criteria
                    </Link>

                    <Link
                        to="/alternatives"
                        className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-800"
                    >
                        <Package size={18} />
                        Alternatives
                    </Link>

                    <Link
                        to="/scores"
                        className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-800"
                    >
                        <BarChart3 size={18} />
                        Scores
                    </Link>

                    <Link
                        to="/result"
                        className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-800"
                    >
                        <Trophy size={18} />
                        TOPSIS Result
                    </Link>

                    <Link
                        to="/users"
                        className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-800"
                    >
                        <Users size={18} />
                        Manage User
                    </Link>

                </nav>

                <div className="p-4 border-t border-slate-800">

                    <button
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-red-500 hover:bg-red-600 cursor-pointer"
                        onClick={handleLogout}
                    >
                        <LogOut size={18} />
                        Logout
                    </button>

                </div>

            </aside>

            {/* MAIN */}
            <main className="flex-1">

                {/* NAVBAR */}
                <header className="bg-white shadow-sm px-8 py-4">

                    <h2 className="font-semibold text-xl">
                        CAT FOOD TOPSIS SYSTEM DASHBOARD
                    </h2>

                </header>

                {/* CONTENT */}
                <section className="p-8">

                    {children}

                </section>

            </main>

        </div>
    );
}

export default DashboardLayout;