const db = require("../config/db");
const bcrypt = require("bcryptjs");

// ====================================
// GET ALL USERS
// ====================================

const getAllUsers = async (req, res) => {

    try {

        const [rows] = await db.query(`
            SELECT
                users.id,
                users.full_name,
                users.email,
                users.role_id,
                roles.role_name
            FROM users
            JOIN roles
                ON users.role_id = roles.id
            ORDER BY users.id ASC
        `);

        res.status(200).json({
            success: true,
            data: rows,
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }

};

// ====================================
// CREATE USER
// ====================================

const createUser = async (req, res) => {

    try {

        const {
            full_name,
            email,
            password,
            role_id,
        } = req.body;

        if (
            !full_name ||
            !email ||
            !password
        ) {
            return res.status(400).json({
                success: false,
                message: "Semua field wajib diisi",
            });
        }

        const [existingUser] =
            await db.query(
                `
                SELECT id
                FROM users
                WHERE email = ?
                `,
                [email]
            );

        if (existingUser.length > 0) {
            return res.status(400).json({
                success: false,
                message: "Email sudah digunakan",
            });
        }

        const hashedPassword =
            await bcrypt.hash(
                password,
                10
            );

        await db.query(
            `
            INSERT INTO users
            (
                role_id,
                full_name,
                email,
                password
            )
            VALUES (?, ?, ?, ?)
            `,
            [
                role_id,
                full_name,
                email,
                hashedPassword,
            ]
        );

        res.status(201).json({
            success: true,
            message: "User berhasil ditambahkan",
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }

};

// ====================================
// UPDATE USER
// ====================================

const updateUser = async (req, res) => {

    try {

        const { id } = req.params;

        const {
            full_name,
            email,
            role_id,
        } = req.body;

        const [existingEmail] =
            await db.query(
                `
                SELECT id
                FROM users
                WHERE email = ?
                AND id != ?
                `,
                [
                    email,
                    id,
                ]
            );

        if (existingEmail.length > 0) {

            return res.status(400).json({
                success: false,
                message: "Email sudah digunakan",
            });

        }

        const [result] =
            await db.query(
                `
                UPDATE users
                SET
                    full_name = ?,
                    email = ?,
                    role_id = ?
                WHERE id = ?
                `,
                [
                    full_name,
                    email,
                    role_id,
                    id,
                ]
            );

        if (
            result.affectedRows === 0
        ) {

            return res.status(404).json({
                success: false,
                message: "User tidak ditemukan",
            });

        }

        res.status(200).json({
            success: true,
            message: "User berhasil diupdate",
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }

};

// ====================================
// DELETE USER
// ====================================

const deleteUser = async (req, res) => {

    try {

        const { id } = req.params;

        const [result] =
            await db.query(
                `
                DELETE FROM users
                WHERE id = ?
                `,
                [id]
            );

        if (
            result.affectedRows === 0
        ) {

            return res.status(404).json({
                success: false,
                message: "User tidak ditemukan",
            });

        }

        res.status(200).json({
            success: true,
            message: "User berhasil dihapus",
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }

};

module.exports = {
    getAllUsers,
    createUser,
    updateUser,
    deleteUser,
};