import { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import api from "../services/api";
import { Trophy, Medal, Award } from "lucide-react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

function Result() {

    const [ranking, setRanking] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchResult = async () => {

        try {

            const res =
                await api.get(
                    "/topsis/calculate"
                );

            setRanking(
                res.data.ranking
            );

        } catch (error) {

            console.log(error);

        } finally {

            setLoading(false);

        }

    };

    const generatePDF = () => {

        const doc = new jsPDF();

        // =========================
        // KOP SURAT
        // =========================

        doc.setFontSize(16);

        doc.text(
            "TOKO CATFOOD PETSHOP",
            105,
            15,
            { align: "center" }
        );

        doc.setFontSize(11);

        doc.text(
            "Jl. Contoh No.123 Kota Bandung",
            105,
            22,
            { align: "center" }
        );

        doc.text(
            "Telp. 0812-3456-7890",
            105,
            28,
            { align: "center" }
        );

        doc.line(15, 33, 195, 33);
        doc.line(15, 34, 195, 34);

        // =========================
        // JUDUL
        // =========================

        doc.setFontSize(14);

        doc.text(
            "LAPORAN HASIL PERANKINGAN TOPSIS",
            105,
            45,
            { align: "center" }
        );

        const today =
            new Date().toLocaleDateString(
                "id-ID"
            );

        doc.setFontSize(11);

        doc.text(
            `Tanggal Cetak : ${today}`,
            14,
            55
        );

        // =========================
        // TABEL
        // =========================

        autoTable(doc, {

            startY: 65,

            head: [[
                "Rank",
                "Nama Produk",
                "Nilai Preferensi"
            ]],

            body: ranking.map(
                (item) => [

                    item.rank,

                    item.product_name,

                    Number(
                        item.preference_value
                    ).toFixed(4),

                ]
            ),

        });

        // =========================
        // REKOMENDASI TERBAIK
        // =========================

        const bestProduct =
            ranking[0];

        const finalY =
            (doc.lastAutoTable?.finalY || 100) + 15;

        if (bestProduct) {

            doc.setFontSize(12);

            doc.text(
                `Rekomendasi Terbaik : ${bestProduct.product_name}`,
                14,
                finalY
            );

            doc.text(
                `Nilai Preferensi : ${Number(
                    bestProduct.preference_value
                ).toFixed(4)}`,
                14,
                finalY + 8
            );

        }

        // =========================
        // TTD
        // =========================

        const signY =
            finalY + 25;

        doc.text(
            `Bandung, ${today}`,
            140,
            signY
        );

        doc.text(
            "Pemilik Toko",
            30,
            signY + 15
        );

        doc.text(
            "User",
            145,
            signY + 15
        );

        doc.text(
            "(....................)",
            20,
            signY + 40
        );

        doc.text(
            "(....................)",
            135,
            signY + 40
        );

        doc.save(
            "Laporan_Ranking_TOPSIS.pdf"
        );

    };

    useEffect(() => {

        fetchResult();

    }, []);

    return (

        <DashboardLayout>

            <div className="flex justify-between items-center mb-6">

                <div>

                    <h1 className="text-3xl font-bold">
                        TOPSIS Result
                    </h1>

                    <p className="text-slate-500">
                        Ranking hasil rekomendasi makanan kucing terbaik
                    </p>

                </div>

                <button
                    onClick={generatePDF}
                    className="
            bg-green-600
            hover:bg-green-700
            text-white
            px-4 py-2
            rounded-lg
        "
                >
                    Export PDF
                </button>

            </div>

            {loading ? (

                <div className="
                    bg-white
                    rounded-xl
                    p-10
                    shadow
                    text-center
                ">
                    Loading...
                </div>

            ) : (

                <>
                    {/* BEST RECOMMENDATION */}

                    {ranking.length > 0 && (

                        <div className="
                            bg-gradient-to-r
                            from-emerald-500
                            to-blue-600
                            text-white
                            rounded-2xl
                            p-8
                            shadow-lg
                            mb-8
                        ">

                            <div className="
                                flex
                                items-center
                                gap-4
                            ">

                                <Trophy size={50} />

                                <div>

                                    <p className="text-sm uppercase">
                                        Best Recommendation
                                    </p>

                                    <h2 className="
                                        text-3xl
                                        font-bold
                                    ">
                                        {
                                            ranking[0]
                                                .product_name
                                        }
                                    </h2>

                                    <p className="mt-2">
                                        Preference Value:
                                        {" "}
                                        <span className="font-bold">
                                            {
                                                Number(
                                                    ranking[0]
                                                        .preference_value
                                                ).toFixed(4)
                                            }
                                        </span>
                                    </p>

                                </div>

                            </div>

                        </div>

                    )}

                    {/* TOP 3 */}

                    <div className="
                        grid
                        md:grid-cols-3
                        gap-6
                        mb-8
                    ">

                        {ranking.slice(0, 3).map(
                            (item, index) => {

                                const icons = [
                                    <Trophy size={32} />,
                                    <Medal size={32} />,
                                    <Award size={32} />,
                                ];

                                return (

                                    <div
                                        key={
                                            item.alternative_id
                                        }
                                        className="
                                            bg-white
                                            rounded-xl
                                            shadow
                                            p-6
                                        "
                                    >

                                        <div className="
                                            flex
                                            justify-between
                                            items-center
                                            mb-4
                                        ">

                                            {icons[index]}

                                            <span
                                                className="
                                                    bg-slate-100
                                                    px-3
                                                    py-1
                                                    rounded-full
                                                    text-sm
                                                "
                                            >
                                                Rank #
                                                {item.rank}
                                            </span>

                                        </div>

                                        <h3 className="
                                            text-lg
                                            font-bold
                                            mb-2
                                        ">
                                            {
                                                item.product_name
                                            }
                                        </h3>

                                        <p className="text-slate-500">
                                            Preference:
                                        </p>

                                        <p className="
                                            text-2xl
                                            font-bold
                                            text-blue-600
                                        ">
                                            {
                                                Number(
                                                    item.preference_value
                                                ).toFixed(4)
                                            }
                                        </p>

                                    </div>

                                );

                            }
                        )}

                    </div>

                    {/* FULL RANKING */}

                    <div className="
                        bg-white
                        rounded-xl
                        shadow
                        overflow-hidden
                    ">

                        <div className="
                            px-6
                            py-4
                            border-b
                        ">

                            <h2 className="
                                text-xl
                                font-semibold
                            ">
                                Ranking Table
                            </h2>

                        </div>

                        <table className="w-full">

                            <thead className="
                                bg-zinc-900
                                text-white
                            ">

                                <tr>

                                    <th className="
                                        p-4
                                        text-left
                                    ">
                                        Rank
                                    </th>

                                    <th className="
                                        p-4
                                        text-left
                                    ">
                                        Product
                                    </th>

                                    <th className="
                                        p-4
                                        text-left
                                    ">
                                        Preference Value
                                    </th>

                                </tr>

                            </thead>

                            <tbody>

                                {ranking.map(
                                    (item) => (

                                        <tr
                                            key={
                                                item.alternative_id
                                            }
                                            className="
                                                border-b
                                            "
                                        >

                                            <td className="p-4">
                                                #{item.rank}
                                            </td>

                                            <td className="p-4 font-medium">
                                                {
                                                    item.product_name
                                                }
                                            </td>

                                            <td className="
                                                p-4
                                                font-bold
                                                text-blue-600
                                            ">
                                                {
                                                    Number(
                                                        item.preference_value
                                                    ).toFixed(4)
                                                }
                                            </td>

                                        </tr>

                                    )
                                )}

                            </tbody>

                        </table>

                    </div>

                </>

            )}

        </DashboardLayout>

    );

}

export default Result;