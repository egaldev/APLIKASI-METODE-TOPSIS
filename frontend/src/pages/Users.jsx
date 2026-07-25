import { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import api from "../services/api";

function Users() {

    const [users, setUsers] =
        useState([]);

    const [form, setForm] =
        useState({
            id: null,
            full_name: "",
            email: "",
            password: "",
            role_id: 3,
        });

    const fetchUsers = async () => {

        try {

            const res =
                await api.get("/users");

            setUsers(
                res.data.data
            );

        } catch (error) {

            console.log(error);

        }

    };

    useEffect(() => {

        fetchUsers();

    }, []);

    const handleEdit = (user) => {

        setForm({
            id: user.id,
            full_name: user.full_name,
            email: user.email,
            password: "",
            role_id: user.role_id,
        });

        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });

    };

    const handleSubmit =
        async (e) => {

            e.preventDefault();

            try {

                if (form.id) {

                    await api.put(
                        `/users/${form.id}`,
                        {
                            full_name:
                                form.full_name,
                            email:
                                form.email,
                            role_id:
                                form.role_id,
                        }
                    );

                    alert(
                        "User berhasil diupdate"
                    );

                } else {

                    await api.post(
                        "/users",
                        form
                    );

                    alert(
                        "User berhasil ditambahkan"
                    );

                }

                setForm({
                    id: null,
                    full_name: "",
                    email: "",
                    password: "",
                    role_id: 3,
                });

                fetchUsers();

            } catch (error) {

                console.log(error);

                alert(
                    error.response?.data?.message ||
                    "Terjadi kesalahan"
                );

            }

        };

    const handleDelete =
        async (id) => {

            if (
                !window.confirm(
                    "Hapus user ini?"
                )
            ) return;

            try {

                await api.delete(
                    `/users/${id}`
                );

                alert(
                    "User berhasil dihapus"
                );

                fetchUsers();

            } catch (error) {

                console.log(error);

            }

        };

    const handleCancelEdit = () => {

        setForm({
            id: null,
            full_name: "",
            email: "",
            password: "",
            role_id: 3,
        });

    };

    return (

        <DashboardLayout>

            <div className="flex justify-between items-center mb-6">

                <div>

                    <h1 className="text-3xl font-bold">
                        Users
                    </h1>

                    <p className="text-slate-500">
                        Manajemen pengguna sistem
                    </p>

                </div>

            </div>

            {/* FORM */}

            <div className="bg-white p-6 rounded-xl shadow mb-8">

                <h2 className="font-semibold text-xl mb-4">

                    {
                        form.id
                            ? "Edit User"
                            : "Add User"
                    }

                </h2>

                <form
                    onSubmit={handleSubmit}
                    className="grid md:grid-cols-4 gap-4"
                >

                    <input
                        type="text"
                        placeholder="Full Name"
                        value={form.full_name}
                        onChange={(e) =>
                            setForm({
                                ...form,
                                full_name:
                                    e.target.value,
                            })
                        }
                        className="border p-3 rounded-lg"
                        required
                    />

                    <input
                        type="email"
                        placeholder="Email"
                        value={form.email}
                        onChange={(e) =>
                            setForm({
                                ...form,
                                email:
                                    e.target.value,
                            })
                        }
                        className="border p-3 rounded-lg"
                        required
                    />

                    <input
                        type="password"
                        placeholder={
                            form.id
                                ? "Kosongkan jika tidak diubah"
                                : "Password"
                        }
                        value={form.password}
                        onChange={(e) =>
                            setForm({
                                ...form,
                                password:
                                    e.target.value,
                            })
                        }
                        className="border p-3 rounded-lg"
                    />

                    <select
                        value={form.role_id}
                        onChange={(e) =>
                            setForm({
                                ...form,
                                role_id:
                                    Number(
                                        e.target.value
                                    ),
                            })
                        }
                        className="border p-3 rounded-lg"
                    >

                        <option value={1}>
                            Super Admin
                        </option>

                        <option value={2}>
                            Admin
                        </option>

                        <option value={3}>
                            User
                        </option>

                    </select>

                    <div className="md:col-span-4 flex gap-3">

                        <button
                            type="submit"
                            className="
                                bg-blue-600
                                hover:bg-blue-700
                                text-white
                                rounded-lg
                                px-6
                                py-3
                            "
                        >
                            {
                                form.id
                                    ? "Update User"
                                    : "Save User"
                            }
                        </button>

                        {
                            form.id && (
                                <button
                                    type="button"
                                    onClick={
                                        handleCancelEdit
                                    }
                                    className="
                                        bg-slate-500
                                        hover:bg-slate-600
                                        text-white
                                        rounded-lg
                                        px-6
                                        py-3
                                    "
                                >
                                    Cancel
                                </button>
                            )
                        }

                    </div>

                </form>

            </div>

            {/* TABLE */}

            <div className="bg-white rounded-xl shadow overflow-hidden">

                <table className="w-full">

                    <thead className="bg-zinc-900 text-white">

                        <tr>

                            <th className="p-4 text-left">
                                Name
                            </th>

                            <th className="p-4 text-left">
                                Email
                            </th>

                            <th className="p-4 text-left">
                                Role
                            </th>

                            <th className="p-4 text-left">
                                Action
                            </th>

                        </tr>

                    </thead>

                    <tbody>

                        {
                            users.map(
                                (user) => (

                                    <tr
                                        key={user.id}
                                        className="border-b"
                                    >

                                        <td className="p-4">
                                            {
                                                user.full_name
                                            }
                                        </td>

                                        <td className="p-4">
                                            {
                                                user.email
                                            }
                                        </td>

                                        <td className="p-4">
                                            {
                                                user.role_name
                                            }
                                        </td>

                                        <td className="p-4">

                                            <div className="flex gap-2">

                                                <button
                                                    onClick={() =>
                                                        handleEdit(
                                                            user
                                                        )
                                                    }
                                                    className="
                                                        bg-yellow-500
                                                        hover:bg-yellow-600
                                                        text-white
                                                        px-3
                                                        py-1
                                                        rounded
                                                    "
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    onClick={() =>
                                                        handleDelete(
                                                            user.id
                                                        )
                                                    }
                                                    className="
                                                        bg-red-500
                                                        hover:bg-red-600
                                                        text-white
                                                        px-3
                                                        py-1
                                                        rounded
                                                    "
                                                >
                                                    Delete
                                                </button>

                                            </div>

                                        </td>

                                    </tr>

                                )
                            )
                        }

                    </tbody>

                </table>

            </div>

        </DashboardLayout>

    );

}

export default Users;