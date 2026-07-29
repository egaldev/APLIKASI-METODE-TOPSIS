import {
    ListChecks,
    Package,
    BarChart3,
    Trophy,
    Users,
    FileText,
} from "lucide-react";

import {
    ResponsiveContainer,
    BarChart,
    Bar,
    CartesianGrid,
    XAxis,
    YAxis,
    Tooltip,
} from "recharts";

import {
    Link,
} from "react-router-dom";

import DashboardLayout from "../layouts/DashboardLayout";
import { useState, useEffect } from "react";
import axios from "axios";

function Dashboard() {
    // state
    const [chartData, setChartData] = useState([]);

    const user =
        JSON.parse(
            localStorage.getItem("user")
        );

    const menus = [

        {
            title: "Criteria",
            description: "Kelola data kriteria penilaian",
            icon: <ListChecks size={38} />,
            color: "bg-blue-500",
            link: "/criteria",
            button: "Open",
        },

        {
            title: "Alternatives",
            description: "Kelola data produk makanan kucing",
            icon: <Package size={38} />,
            color: "bg-green-500",
            link: "/alternatives",
            button: "Open",
        },

        {
            title: "Scores",
            description: "Input nilai setiap alternatif",
            icon: <BarChart3 size={38} />,
            color: "bg-yellow-500",
            link: "/scores",
            button: "Open",
        },

        {
            title: "TOPSIS Result",
            description: "Lihat hasil ranking TOPSIS",
            icon: <Trophy size={38} />,
            color: "bg-red-500",
            link: "/result",
            button: "Open",
        },

        {
            title: "Manage User",
            description: "Kelola akun pengguna sistem",
            icon: <Users size={38} />,
            color: "bg-purple-500",
            link: "/users",
            button: "Open",
        },

        {
            title: "Reports",
            description: "Cetak seluruh laporan PDF",
            icon: <FileText size={38} />,
            color: "bg-cyan-500",
            link: "/criteria",
            button: "Open",
        },

    ];

    useEffect(() => {

        getChartData();

    }, [])

    // Function mengambil data ranking TOPSIS dari backend
    const getChartData = async () => {

        try {

            // Ambil token login dari localStorage
            const token = localStorage.getItem("token");

            // Request GET ke endpoint TOPSIS
            const response = await axios.get(

                "http://localhost:3001/api/topsis/calculate",

                {

                    headers: {

                        Authorization: `Bearer ${token}`,

                    },

                }

            );

            console.log(response.data);

            // Ubah response API menjadi format yang dimengerti Recharts
            const chart = response.data.ranking.map((item) => ({

                // Nama produk
                name: item.product_name,

                // Nilai preferensi
                score: Number(item.preference_value),

            }));

            // Simpan ke state
            setChartData(chart);

        }

        catch (error) {

            console.log(error);

        }

    };

    return (

        <DashboardLayout>

            {/* HEADER */}

            <div className="mb-10">

                <h1 className="text-4xl font-bold text-slate-800">

                    Dashboard

                </h1>

                <p className="text-slate-500 mt-2">

                    Selamat datang,

                    <span className="font-semibold">

                        {" "}

                        {user?.full_name}

                    </span>

                    .

                    Silakan pilih menu yang ingin dikelola.

                </p>

            </div>

            {/* MENU CARD */}

            <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-6">

                {menus.map((menu, index) => (

                    <div

                        key={index}

                        className="

                            bg-white

                            rounded-2xl

                            shadow-md

                            hover:shadow-xl

                            transition

                            p-6

                            cursor-pointer

                        "

                    >

                        <div

                            className={`${menu.color}
                            w-16
                            h-16
                            rounded-xl
                            text-white
                            flex
                            items-center
                            justify-center
                            mb-5`}

                        >

                            {menu.icon}

                        </div>

                        <h2 className="text-xl font-bold">

                            {menu.title}

                        </h2>

                        <p className="text-slate-500 mt-2 mb-6">

                            {menu.description}

                        </p>

                        <Link

                            to={menu.link}

                            className="

                                inline-block

                                bg-slate-900

                                hover:bg-slate-800

                                text-white

                                px-5

                                py-2

                                rounded-lg

                            "

                        >

                            {menu.button}

                        </Link>

                    </div>

                ))}

            </div>

            {/* INFO */}

            <div className="mt-10">

                <div className="bg-white rounded-2xl shadow p-6">

                    <h2 className="text-xl font-bold mb-4">

                        Sistem Pendukung Keputusan

                    </h2>

                    <p className="text-slate-600 leading-8">

                        Sistem ini digunakan untuk membantu proses
                        pemilihan makanan kucing terbaik menggunakan
                        metode

                        <span className="font-bold">

                            {" "}TOPSIS (Technique for Order Preference by Similarity to Ideal Solution)

                        </span>

                        .

                        Melalui sistem ini pengguna dapat mengelola data
                        kriteria, alternatif, memberikan penilaian,
                        menghasilkan ranking, mengelola pengguna,
                        serta mencetak laporan dalam bentuk PDF.

                    </p>

                </div>

            </div>

            {/* =========================
    CHART TOP 10 RANKING TOPSIS
========================= */}

            <div className="mt-10 bg-white rounded-2xl shadow p-6">

                {/* Judul Card */}
                <h2 className="text-xl font-bold mb-6">

                    TOP 10 Ranking TOPSIS

                </h2>

                {/* ResponsiveContainer membuat chart otomatis menyesuaikan ukuran layar */}
                <ResponsiveContainer
                    width="100%"
                    height={400}
                >

                    {/* data={chartData} mengambil data dari state */}
                    <BarChart
                        data={chartData}
                        margin={{
                            top: 20,
                            right: 30,
                            left: 20,
                            bottom: 70,
                        }}
                    >

                        {/* Garis bantu */}
                        <CartesianGrid strokeDasharray="3 3" />

                        {/* Nama produk */}
                        <XAxis
                            dataKey="name"
                            angle={-20}
                            textAnchor="end"
                            interval={0}
                        />

                        {/* Nilai preferensi */}
                        <YAxis />

                        {/* Popup saat mouse diarahkan */}
                        <Tooltip />

                        {/* Batang chart */}
                        <Bar
                            dataKey="score"
                            fill="#2563EB"
                            radius={[8, 8, 0, 0]}
                        />

                    </BarChart>

                </ResponsiveContainer>

            </div>

        </DashboardLayout>

    );

}

export default Dashboard;