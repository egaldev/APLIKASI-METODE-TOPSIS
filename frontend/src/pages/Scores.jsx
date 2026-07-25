import { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import api from "../services/api";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

function Scores() {

    const [alternatives, setAlternatives] = useState([]);
    const [criteria, setCriteria] = useState([]);
    const [scores, setScores] = useState({});
    const [savedScores, setSavedScores] = useState([]);

    const fetchData = async () => {

        try {

            const altRes =
                await api.get("/alternatives");

            const criRes =
                await api.get("/criteria");

            const scoreRes =
                await api.get("/scores");

            const alternativesData =
                altRes.data.data;

            const criteriaData =
                criRes.data.data;

            const scoresData =
                scoreRes.data.data;

            setAlternatives(
                alternativesData
            );

            setCriteria(
                criteriaData
            );

            setSavedScores(
                scoresData
            );

            const temp = {};

            scoresData.forEach(
                (item) => {

                    const alt =
                        alternativesData.find(
                            (a) =>
                                a.product_name ===
                                item.product_name
                        );

                    const cri =
                        criteriaData.find(
                            (c) =>
                                c.criteria_name ===
                                item.criteria_name
                        );

                    if (alt && cri) {

                        temp[
                            `${alt.id}_${cri.id} `
                        ] = item.score;

                    }

                }
            );

            setScores(temp);

        } catch (error) {

            console.log(error);

        }

    };

    const generatePDF = () => {

        const doc = new jsPDF();

        // KOP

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

        // JUDUL

        doc.setFontSize(14);

        doc.text(
            "LAPORAN NILAI ALTERNATIF",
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

        // TABEL

        autoTable(doc, {

            startY: 65,

            head: [[
                "No",
                "Produk",
                "Kriteria",
                "Nilai"
            ]],

            body: savedScores.map(
                (item, index) => [

                    index + 1,

                    item.product_name,

                    item.criteria_name,

                    item.score,

                ]
            ),

        });

        // TTD

        const finalY =
            (doc.lastAutoTable?.finalY || 100) + 20;

        doc.text(
            `Bandung, ${today}`,
            140,
            finalY
        );

        doc.text(
            "Pemilik Toko",
            30,
            finalY + 15
        );

        doc.text(
            "User",
            145,
            finalY + 15
        );

        doc.text(
            "(....................)",
            20,
            finalY + 40
        );

        doc.text(
            "(....................)",
            135,
            finalY + 40
        );

        doc.save(
            "Laporan_Scores.pdf"
        );

    };

    useEffect(() => {

        fetchData();

    }, []);

    const handleChange = (
        alternativeId,
        criteriaId,
        value
    ) => {

        setScores({
            ...scores,
            [`${alternativeId}_${criteriaId} `]:
                value,
        });

    };

    const handleSave = async () => {

        try {

            for (const alt of alternatives) {

                for (const cri of criteria) {

                    const score =
                        scores[
                        `${alt.id}_${cri.id} `
                        ];

                    if (!score) continue;

                    await api.post(
                        "/scores",
                        {
                            alternative_id:
                                alt.id,
                            criteria_id:
                                cri.id,
                            score,
                        }
                    );

                }

            }

            alert(
                "Score berhasil disimpan"
            );

            fetchData();

        } catch (error) {

            console.log(error);

            alert(
                "Gagal menyimpan score"
            );

        }

    };

    return (

        <DashboardLayout>

            <div className="flex justify-between items-center mb-6">

                <div>

                    <h1 className="text-3xl font-bold">
                        Scores
                    </h1>

                    <p className="text-slate-500">
                        Input nilai alternatif untuk setiap kriteria
                    </p>

                </div>

                <div className="flex gap-3">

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

                    <button
                        onClick={handleSave}
                        className="
                            bg-blue-600
                            hover:bg-blue-700
                            text-white
                            px-5 py-2
                            rounded-lg
                        "
                    >
                        Save Scores
                    </button>

                </div>

            </div>

            {/* MATRIX INPUT */}

            <div
                className="
                bg-white
                rounded-xl
                shadow
                overflow-x-auto
                mb-8
            "
            >

                <table className="w-full">

                    <thead className="bg-zinc-900 text-white">

                        <tr>

                            <th className="p-4 text-left">
                                Product
                            </th>

                            {criteria.map((c) => (

                                <th
                                    key={c.id}
                                    className="p-4 text-center"
                                >
                                    {c.criteria_name}
                                </th>

                            ))}

                        </tr>

                    </thead>

                    <tbody>

                        {alternatives.map((alt) => (

                            <tr
                                key={alt.id}
                                className="border-b"
                            >

                                <td className="p-4 font-medium">
                                    {alt.product_name}
                                </td>

                                {criteria.map((cri) => (

                                    <td
                                        key={cri.id}
                                        className="p-3 text-center"
                                    >

                                        <input
                                            type="number"
                                            min="1"
                                            max="5"
                                            value={
                                                scores[
                                                `${alt.id}_${cri.id} `
                                                ] || ""
                                            }
                                            onChange={(e) =>
                                                handleChange(
                                                    alt.id,
                                                    cri.id,
                                                    e.target.value
                                                )
                                            }
                                            className="
                                            w-20
                                            border
                                            border-slate-300
                                            rounded-lg
                                            p-2
                                            text-center
                                            focus:ring-2
                                            focus:ring-blue-500
                                            focus:outline-none
                                        "
                                        />

                                    </td>

                                ))}

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

            {/* SAVED SCORES */}

            <div
                className="
                bg-white
                rounded-xl
                shadow
                overflow-hidden
            "
            >

                <div className="bg-zinc-900 text-white px-6 py-4">

                    <h2 className="text-xl font-semibold">
                        Saved Scores
                    </h2>

                </div>

                <table className="w-full">

                    <thead>

                        <tr className="border-b bg-slate-50">

                            <th className="p-4 text-left">
                                Product
                            </th>

                            <th className="p-4 text-left">
                                Criteria
                            </th>

                            <th className="p-4 text-left">
                                Score
                            </th>

                        </tr>

                    </thead>

                    <tbody>

                        {savedScores.length > 0 ? (

                            savedScores.map((item) => (

                                <tr
                                    key={item.id}
                                    className="border-b"
                                >

                                    <td className="p-4">
                                        {item.product_name}
                                    </td>

                                    <td className="p-4">
                                        {item.criteria_name}
                                    </td>

                                    <td className="p-4 font-semibold">
                                        {item.score}
                                    </td>

                                </tr>

                            ))

                        ) : (

                            <tr>

                                <td
                                    colSpan="3"
                                    className="
                                    p-8
                                    text-center
                                    text-slate-500
                                "
                                >
                                    Belum ada data score
                                </td>

                            </tr>

                        )}

                    </tbody>

                </table>

            </div>

        </DashboardLayout>

    );

}

export default Scores;
