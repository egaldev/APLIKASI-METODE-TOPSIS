const db = require("../config/db");

// GET ALL
const getAllAlternatives = async (req, res) => {
    try {
        const [rows] = await db.query(`
            SELECT *
            FROM alternatives
            ORDER BY id ASC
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

// CREATE
const createAlternative = async (req, res) => {
    try {
        const {
            product_code,
            product_name,
            brand,
            category,
            package_weight,
            image_url,
            description,
        } = req.body;

        await db.query(
            `
            INSERT INTO alternatives
            (
                product_code,
                product_name,
                brand,
                category,
                package_weight,
                image_url,
                description
            )
            VALUES (?, ?, ?, ?, ?, ?, ?)
            `,
            [
                product_code,
                product_name,
                brand,
                category,
                package_weight,
                image_url,
                description,
            ]
        );

        res.status(201).json({
            success: true,
            message: "Produk berhasil ditambahkan",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// UPDATE
const updateAlternative = async (req, res) => {
    try {
        const { id } = req.params;

        const {
            product_code,
            product_name,
            brand,
            category,
            package_weight,
            image_url,
            description,
        } = req.body;

        const [result] = await db.query(
            `
            UPDATE alternatives
            SET
                product_code = ?,
                product_name = ?,
                brand = ?,
                category = ?,
                package_weight = ?,
                image_url = ?,
                description = ?
            WHERE id = ?
            `,
            [
                product_code,
                product_name,
                brand,
                category,
                package_weight,
                image_url,
                description,
                id,
            ]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Produk tidak ditemukan",
            });
        }

        res.status(200).json({
            success: true,
            message: "Produk berhasil diupdate",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// DELETE
const deleteAlternative = async (req, res) => {
    try {
        const { id } = req.params;

        const [result] = await db.query(
            `
            DELETE FROM alternatives
            WHERE id = ?
            `,
            [id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Produk tidak ditemukan",
            });
        }

        res.status(200).json({
            success: true,
            message: "Produk berhasil dihapus",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

module.exports = {
    getAllAlternatives,
    createAlternative,
    updateAlternative,
    deleteAlternative,
};