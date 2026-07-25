import { useState } from "react";
import { Mail, Lock, User, Cat } from "lucide-react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";
import loginBg from "../assets/login_page.jpeg";

function Register() {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        full_name: "",
        email: "",
        password: "",
        confirmPassword: "",
    });

    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (form.password !== form.confirmPassword) {
            alert("Password dan Confirm Password tidak sama");
            return;
        }

        try {
            setLoading(true);

            await api.post("/auth/register", {
                full_name: form.full_name,
                email: form.email,
                password: form.password,
            });

            alert("Registrasi berhasil");

            navigate("/");
        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Registrasi gagal"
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
                        Register
                    </h2>

                    <p className="text-sm sm:text-base text-slate-500 mb-8">
                        Buat akun baru
                    </p>

                    <form
                        onSubmit={handleSubmit}
                        className="space-y-5"
                    >

                        {/* Full Name */}
                        <div>

                            <label className="text-sm font-medium text-slate-600">
                                Full Name
                            </label>

                            <div className="flex items-center border rounded-xl px-3 mt-2 focus-within:ring-2 focus-within:ring-blue-500">

                                <User
                                    size={18}
                                    className="text-slate-400 shrink-0"
                                />

                                <input
                                    type="text"
                                    placeholder="Nama Lengkap"
                                    className="w-full p-3 text-sm sm:text-base outline-none bg-transparent"
                                    value={form.full_name}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            full_name:
                                                e.target.value,
                                        })
                                    }
                                />

                            </div>

                        </div>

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
                                    placeholder="email@gmail.com"
                                    className="w-full p-3 text-sm sm:text-base outline-none bg-transparent"
                                    value={form.email}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            email:
                                                e.target.value,
                                        })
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
                                    placeholder="********"
                                    className="w-full p-3 text-sm sm:text-base outline-none bg-transparent"
                                    value={form.password}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            password:
                                                e.target.value,
                                        })
                                    }
                                />

                            </div>

                        </div>

                        {/* Confirm Password */}
                        <div>

                            <label className="text-sm font-medium text-slate-600">
                                Confirm Password
                            </label>

                            <div className="flex items-center border rounded-xl px-3 mt-2 focus-within:ring-2 focus-within:ring-blue-500">

                                <Lock
                                    size={18}
                                    className="text-slate-400 shrink-0"
                                />

                                <input
                                    type="password"
                                    placeholder="********"
                                    className="w-full p-3 text-sm sm:text-base outline-none bg-transparent"
                                    value={form.confirmPassword}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            confirmPassword:
                                                e.target.value,
                                        })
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
                                ? "Registering..."
                                : "Register"}
                        </button>

                    </form>

                    <p className="text-center mt-6 text-sm text-slate-500">

                        Sudah punya akun?

                        <Link
                            to="/"
                            className="ml-1 font-medium text-blue-600 hover:text-blue-700"
                        >
                            Login
                        </Link>

                    </p>

                </div>

            </div>

        </div>
    );
}

export default Register;