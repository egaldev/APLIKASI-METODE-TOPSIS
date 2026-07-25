import { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import api from "../services/api";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

function Criteria() {
    const [isEdit, setIsEdit] = useState(false);
    const [selectedId, setSelectedId] = useState(null);
    const [criteria, setCriteria] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [search, setSearch] = useState("");



    const filteredCriteria =
        criteria.filter((item) =>
            item.criteria_name
                .toLowerCase()
                .includes(
                    search.toLowerCase()
                ) ||
            item.code
                .toLowerCase()
                .includes(
                    search.toLowerCase()
                )
        );

    const [formData, setFormData] = useState({
        code: "",
        criteria_name: "",
        weight: "",
        type: "benefit",
        description: "",
    });




    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleEdit = (item) => {

        setIsEdit(true);

        setSelectedId(item.id);

        setFormData({
            code: item.code,
            criteria_name: item.criteria_name,
            weight: item.weight,
            type: item.type,
            description: item.description,
        });

        setShowModal(true);
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            if (isEdit) {

                await api.put(
                    `/criteria/${selectedId}`,
                    formData
                );

            } else {

                await api.post(
                    "/criteria",
                    formData
                );

            }

            fetchCriteria();

            setShowModal(false);

            setIsEdit(false);

            setSelectedId(null);

            setFormData({
                code: "",
                criteria_name: "",
                weight: "",
                type: "benefit",
                description: "",
            });

        } catch (error) {

            console.log(error);

            alert("Gagal menyimpan data");
        }
    };

    const handleDelete = async (id) => {

        const confirmDelete =
            window.confirm(
                "Hapus data ini?"
            );

        if (!confirmDelete) return;

        try {

            await api.delete(
                `/criteria/${id}`
            );

            fetchCriteria();

        } catch (error) {

            console.log(error);

            alert("Gagal menghapus");

        }
    };


    const fetchCriteria = async () => {
        try {
            const res = await api.get("/criteria");

            setCriteria(res.data.data);
        } catch (error) {
            console.log(error);
        }
    };

    const generatePDF = () => {

        const doc = new jsPDF();

        // KOP SURAT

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

        doc.line(
            15,
            33,
            195,
            33
        );

        doc.line(
            15,
            34,
            195,
            34
        );

        // JUDUL

        doc.setFontSize(14);

        doc.text(
            "LAPORAN DATA KRITERIA",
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
                "Kode",
                "Kriteria",
                "Bobot",
                "Tipe",
                "Deskripsi"
            ]],

            body: criteria.map(
                (item, index) => [
                    index + 1,
                    item.code,
                    item.criteria_name,
                    item.weight,
                    item.type,
                    item.description,
                ]
            ),
        });

        // TTD

        const finalY =
            doc.lastAutoTable.finalY + 20;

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
            "Laporan_Kriteria.pdf"
        );

    };

    useEffect(() => {
        fetchCriteria();
    }, []);

    return (
        <DashboardLayout>

            <div className="flex justify-between items-center mb-6">

                <div>

                    <h2>
                        {isEdit ? "Edit Criteria" : "Criteria"}
                    </h2>
                    <p className="text-slate-500">
                        Manage criteria data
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
                        onClick={() => {

                            setIsEdit(false);

                            setSelectedId(null);

                            setFormData({
                                code: "",
                                criteria_name: "",
                                weight: "",
                                type: "benefit",
                                description: "",
                            });

                            setShowModal(true);

                        }}
                        className="
            bg-blue-600
            hover:bg-blue-700
            text-white
            px-4 py-2
            rounded-lg
        "
                    >
                        Add Criteria
                    </button>

                </div>

            </div>

            {/* Searchbox */}
            <div className="mb-4">

                <input
                    type="text"
                    placeholder="Search criteria..."
                    value={search}
                    onChange={(e) =>
                        setSearch(
                            e.target.value
                        )
                    }
                    className="
                        w-full
                        md:w-80
                        border
                        rounded-lg
                        px-4
                        py-2
                        focus:outline-none
                        focus:ring-2
                        focus:ring-blue-500
                    "
                />

            </div>

            <div className="bg-white rounded-xl shadow overflow-hidden">

                <table className="w-full">

                    <thead className="bg-zinc-900 text-white">

                        <tr>

                            <th className="p-4 text-left">
                                Code
                            </th>

                            <th className="p-4 text-left">
                                Criteria
                            </th>

                            <th className="p-4 text-left">
                                Weight
                            </th>

                            <th className="p-4 text-left">
                                Type
                            </th>

                            <th className="p-4 text-left">
                                Description
                            </th>

                            <th className="p-4 text-left">
                                Action
                            </th>

                        </tr>

                    </thead>

                    <tbody>

                        {filteredCriteria.map((item) => (

                            <tr
                                key={item.id}
                                className="border-b"
                            >

                                <td className="p-4">
                                    {item.code}
                                </td>

                                <td className="p-4">
                                    {item.criteria_name}
                                </td>

                                <td className="p-4">
                                    {item.weight}
                                </td>

                                <td className="p-4">

                                    <span
                                        className={`
                                            px-3 py-1 rounded-full text-sm
                                            ${item.type === "benefit"
                                                ? "bg-green-100 text-green-700"
                                                : "bg-red-100 text-red-700"
                                            }
                                        `}
                                    >
                                        {item.type}
                                    </span>

                                </td>

                                <td className="p-4">
                                    {item.description}
                                </td>

                                <td className="p-4">

                                    <div className="flex gap-2">

                                        <button
                                            onClick={() =>
                                                handleEdit(item)
                                            }
                                            className="
                                                bg-yellow-500
                                                text-white
                                                px-3 py-1
                                                rounded cursor-pointer
                                             "
                                        >
                                            Edit
                                        </button>

                                        <button
                                            onClick={() =>
                                                handleDelete(item.id)
                                            }
                                            className="
                                                    bg-red-500
                                                    text-white
                                                    px-3 py-1
                                                    rounded cursor-pointer
                                                "
                                        >
                                            Delete
                                        </button>

                                    </div>

                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

            {/* MODAL */}

            {showModal && (

                <div className="
                    fixed inset-0
                    bg-black/50
                    flex items-center justify-center
                    z-50
                ">

                    <div className="
                        bg-white
                        rounded-xl
                        p-6
                        w-full
                        max-w-lg
                    ">

                        <h2 className="
                            text-2xl
                            font-bold
                            mb-5
                        ">
                            Add Criteria
                        </h2>

                        <form
                            onSubmit={handleSubmit}
                        >

                            <input
                                type="text"
                                name="code"
                                placeholder="Code"
                                value={formData.code}
                                onChange={handleChange}
                                className="
                                    w-full
                                    border
                                    p-3
                                    rounded
                                    mb-3
                                "
                            />

                            <input
                                type="text"
                                name="criteria_name"
                                placeholder="Criteria Name"
                                value={formData.criteria_name}
                                onChange={handleChange}
                                className="
                                    w-full
                                    border
                                    p-3
                                    rounded
                                    mb-3
                                "
                            />

                            <input
                                type="number"
                                step="0.01"
                                name="weight"
                                placeholder="Weight"
                                value={formData.weight}
                                onChange={handleChange}
                                className="
                                    w-full
                                    border
                                    p-3
                                    rounded
                                    mb-3
                                "
                            />

                            <select
                                name="type"
                                value={formData.type}
                                onChange={handleChange}
                                className="
                                    w-full
                                    border
                                    p-3
                                    rounded
                                    mb-3
                                "
                            >

                                <option value="benefit">
                                    Benefit
                                </option>

                                <option value="cost">
                                    Cost
                                </option>

                            </select>

                            <textarea
                                name="description"
                                placeholder="Description"
                                value={formData.description}
                                onChange={handleChange}
                                rows="4"
                                className="
                                    w-full
                                    border
                                    p-3
                                    rounded
                                    mb-4
                                "
                            />

                            <div className="
                                flex
                                justify-end
                                gap-2
                            ">

                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowModal(false)
                                    }
                                    className="
                                        bg-gray-300
                                        px-4 py-2
                                        rounded
                                    "
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="
                                        bg-blue-600
                                        hover:bg-blue-700
                                        text-white
                                        px-4 py-2
                                        rounded
                                    "
                                >
                                    {
                                        isEdit
                                            ? "Update"
                                            : "Save"
                                    }
                                </button>

                            </div>

                        </form>

                    </div>

                </div>

            )}

        </DashboardLayout>
    );
}

export default Criteria;