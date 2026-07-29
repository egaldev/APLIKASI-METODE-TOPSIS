import { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import api from "../services/api";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

function Alternatives() {
    const [isEdit, setIsEdit] = useState(false);
    const [selectedId, setSelectedId] = useState(null);
    const [alternatives, setAlternatives] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [search, setSearch] = useState("");



    const filteredAlternatives =
        alternatives.filter(
            (item) =>
                item.product_name
                    .toLowerCase()
                    .includes(search.toLowerCase()) ||
                item.product_code
                    .toLowerCase()
                    .includes(search.toLowerCase()) ||
                item.brand
                    .toLowerCase()
                    .includes(search.toLowerCase())
        );

    const [formData, setFormData] = useState({
        product_code: "",
        product_name: "",
        brand: "",
        category: "",
        package_weight: "",
        image_url: "",
        description: "",
    });





    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleAdd = () => {
        setIsEdit(false);
        setSelectedId(null);
        setFormData({
            product_code: "",
            product_name: "",
            brand: "",
            category: "",
            package_weight: "",
            image_url: "",
            description: "",
        });
        setShowModal(true);
    };

    const handleEdit = (item) => {

        setIsEdit(true);

        setSelectedId(item.id);

        setFormData({
            product_code: item.product_code,
            product_name: item.product_name,
            brand: item.brand,
            category: item.category,
            package_weight: item.package_weight,
            image_url: item.image_url,
            description: item.description,
        });

        setShowModal(true);
    }

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            if (isEdit) {

                await api.put(
                    `/alternatives/${selectedId}`,
                    formData
                );

            } else {

                await api.post(
                    "/alternatives",
                    formData
                );

            }

            fetchAlternatives();

            setShowModal(false);

            setIsEdit(false);

            setSelectedId(null);

            setFormData({
                product_code: "",
                product_name: "",
                brand: "",
                category: "",
                package_weight: "",
                image_url: "",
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
                "Hapus produk ini?"
            );

        if (!confirmDelete) return;

        try {

            await api.delete(
                `/alternatives/${id}`
            );

            fetchAlternatives();

        } catch (error) {

            console.log(error);

            alert("Gagal menghapus");

        }
    };

    const fetchAlternatives = async () => {
        try {
            const res =
                await api.get("/alternatives");

            setAlternatives(res.data.data);

        } catch (error) {
            console.log(error);
        }
    };

    // GENERATE PDF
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
            "LAPORAN DATA ALTERNATIF",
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
                "Nama Produk",
                "Brand",
                "Kategori"
            ]],

            body: alternatives.map(
                (item, index) => [
                    index + 1,
                    item.code,
                    item.product_name,
                    item.brand,
                    item.category,
                ]
            ),

        });

        // AREA TANDA TANGAN (TTD)
        const finalY = (doc.lastAutoTable?.finalY || 100) + 15;

        // Koordinat sumbu X tengah untuk kolom Kiri & Kanan
        const leftColX = 55;   // Rata tengah kolom kiri
        const rightColX = 155; // Rata tengah kolom kanan

        // Tanggal
        doc.text(`Bogor, ${today}`, rightColX, finalY, { align: "center" });

        // Jabatan / Peran
        doc.text("Pemilik Toko", leftColX, finalY + 10, { align: "center" });
        doc.text("Admin / User", rightColX, finalY + 10, { align: "center" });

        // --- GARIS LURUS TANDA TANGAN ---
        // doc.line(x_awal, y, x_akhir, y)

        // Garis TTD Kiri (panjang garis 50 unit: dari X=30 sampai X=80)
        doc.line(leftColX - 25, finalY + 35, leftColX + 25, finalY + 35);

        // Garis TTD Kanan (panjang garis 50 unit: dari X=130 sampai X=180)
        doc.line(rightColX - 25, finalY + 35, rightColX + 25, finalY + 35);

        // Nama Terang (Opsional: Jika ingin menambahkan tulisan nama di bawah garis)
        // doc.text("( Nama Pemilik )", leftColX, finalY + 42, { align: "center" });
        // doc.text("( Nama Admin )", rightColX, finalY + 42, { align: "center" });
        doc.save(
            "Laporan_Alternatif.pdf"
        );

    };

    useEffect(() => {
        fetchAlternatives();
    }, []);

    return (
        <DashboardLayout>

            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-3xl font-bold">
                        Alternatives
                    </h1>

                    <p className="text-slate-500">
                        Manage product data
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
                        onClick={handleAdd}
                        className="
            bg-blue-600
            hover:bg-blue-700
            text-white
            px-4 py-2
            rounded-lg
        "
                    >
                        Add Alternative
                    </button>

                </div>

            </div>

            {/* Searchbox */}
            <div className="mb-4">

                <input
                    type="text"
                    placeholder="Search product..."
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
                                Product
                            </th>

                            <th className="p-4 text-left">
                                Brand
                            </th>

                            <th className="p-4 text-left">
                                Category
                            </th>

                            <th className="p-4 text-left">
                                Weight
                            </th>

                            <th className="p-4 text-left">
                                Action
                            </th>

                        </tr>
                    </thead>

                    <tbody>

                        {filteredAlternatives.map((item) => (

                            <tr
                                key={item.id}
                                className="border-b"
                            >

                                <td className="p-4">
                                    {item.product_code}
                                </td>

                                <td className="p-4">
                                    {item.product_name}
                                </td>

                                <td className="p-4">
                                    {item.brand}
                                </td>

                                <td className="p-4">
                                    {item.category}
                                </td>

                                <td className="p-4">
                                    {item.package_weight} kg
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
                            rounded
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
                            rounded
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

            {/* CARD */}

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

                        <h2 className="text-2xl font-bold mb-5">
                            {isEdit ? "Edit Product" : "Add Product"}
                        </h2>

                        <form
                            onSubmit={handleSubmit}
                        >

                            <input
                                type="text"
                                name="product_code"
                                placeholder="Product Code"
                                value={formData.product_code}
                                onChange={handleChange}
                                className="border-solid border-2 border-gray-300 p-3 rounded mb-3 mx-2"
                            />

                            <input
                                type="text"
                                name="product_name"
                                placeholder="Product Name"
                                value={formData.product_name}
                                onChange={handleChange}
                                className="border-solid border-2 border-gray-300 p-3 rounded mb-3 mx-2"
                            />

                            <input
                                type="text"
                                name="brand"
                                placeholder="Brand"
                                value={formData.brand}
                                onChange={handleChange}
                                className="border-solid border-2 border-gray-300 p-3 rounded mb-3 mx-2"
                            />

                            <input
                                type="text"
                                name="category"
                                placeholder="Category"
                                value={formData.category}
                                onChange={handleChange}
                                className="border-solid border-2 border-gray-300 p-3 rounded mb-3 mx-2"
                            />

                            <input
                                type="number"
                                step="0.01"
                                name="package_weight"
                                placeholder="Package Weight"
                                value={formData.package_weight}
                                onChange={handleChange}
                                className="border-solid border-2 border-gray-300 p-3 rounded mb-3 mx-2"
                            />

                            <input
                                type="text"
                                name="image_url"
                                placeholder="Image URL"
                                value={formData.image_url}
                                onChange={handleChange}
                                className="border-solid border-2 border-gray-300 p-3 rounded mb-3 mx-2"
                            />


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

export default Alternatives;