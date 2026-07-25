import { useState } from "react";
import { Mail, Lock, Cat } from "lucide-react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";
import loginBg from "../assets/login_page.jpeg";

function Login() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);

            const response = await api.post("/auth/login", {
                email,
                password,
            });

            localStorage.setItem("token", response.data.token);

            localStorage.setItem(
                "user",
                JSON.stringify(response.data.user)
            );

            navigate("/dashboard");
        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Login gagal"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex flex-col lg:flex-row bg-slate-100">

            {/* LEFT */}
            <div
                className="hidden lg:flex lg:w-1/2 relative items-center justify-center bg-cover bg-center"
                style={{
                    backgroundImage: `url(${loginBg})`,
                }}
            >
            </div>

            {/* RIGHT */}
            <div className="w-full lg:w-1/2 flex items-center justify-center px-5 py-10 sm:px-8 lg:px-12">

                <div className="w-full max-w-md bg-white rounded-2xl sm:rounded-3xl shadow-2xl p-6 sm:p-8">

                    {/* Logo Mobile */}
                    <div className="lg:hidden text-center mb-8">

                        <div className="flex justify-center mb-3">
                            <Cat
                                size={48}
                                className="text-slate-900"
                            />
                        </div>

                        <h1 className="text-2xl font-bold text-slate-800">
                            CatFood Selection
                        </h1>

                        <p className="text-slate-500 mt-2 text-sm">
                            Sistem Pendukung Keputusan
                            Pemilihan Makanan Kucing
                        </p>

                    </div>

                    <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 mb-2">
                        Selamat Datang
                    </h2>

                    <p className="text-sm sm:text-base text-slate-500 mb-8">
                        Login untuk melanjutkan
                    </p>

                    <form
                        onSubmit={handleLogin}
                        className="space-y-5"
                    >

                        {/* Email */}
                        <div>
                            <label className="text-sm font-medium text-slate-600">
                                Email
                            </label>

                            <div className="flex items-center border rounded-xl px-3 mt-2 focus-within:ring-2 focus-within:ring-blue-500">

                                <Mail
                                    size={18}
                                    className="text-slate-400 shrink-0"
                                />

                                <input
                                    type="email"
                                    placeholder="admin@test.com"
                                    className="w-full p-3 text-sm sm:text-base outline-none bg-transparent"
                                    value={email}
                                    onChange={(e) =>
                                        setEmail(e.target.value)
                                    }
                                />

                            </div>
                        </div>

                        {/* Password */}
                        <div>

                            <label className="text-sm font-medium text-slate-600">
                                Password
                            </label>

                            <div className="flex items-center border rounded-xl px-3 mt-2 focus-within:ring-2 focus-within:ring-blue-500">

                                <Lock
                                    size={18}
                                    className="text-slate-400 shrink-0"
                                />

                                <input
                                    type="password"
                                    placeholder="••••••••"
                                    className="w-full p-3 text-sm sm:text-base outline-none bg-transparent"
                                    value={password}
                                    onChange={(e) =>
                                        setPassword(
                                            e.target.value
                                        )
                                    }
                                />

                            </div>

                        </div>

                        {/* Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-slate-900 hover:bg-slate-800 disabled:opacity-60 disabled:cursor-not-allowed text-white rounded-xl py-3 font-semibold transition-all duration-300"
                        >
                            {loading
                                ? "Signing In..."
                                : "Sign In"}
                        </button>

                    </form>

                    <p className="text-center mt-6 text-sm text-slate-500">

                        Belum punya akun?

                        <Link
                            to="/register"
                            className="ml-1 font-medium text-blue-600 hover:text-blue-700"
                        >
                            Register
                        </Link>

                    </p>

                </div>

            </div>

        </div>
    );
}

export default Login;