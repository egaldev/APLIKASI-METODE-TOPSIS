const db = require("../config/db");

// GET ALL
const getAllCriteria = async (req, res) => {
    try {
        const [rows] = await db.query(
            "SELECT * FROM criteria ORDER BY id ASC"
        );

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
const createCriteria = async (req, res) => {
    try {
        const {
            code,
            criteria_name,
            weight,
            type,
            description,
        } = req.body;

        await db.query(
            `
            INSERT INTO criteria
            (
                code,
                criteria_name,
                weight,
                type,
                description
            )
            VALUES (?, ?, ?, ?, ?)
            `,
            [
                code,
                criteria_name,
                weight,
                type,
                description,
            ]
        );

        res.status(201).json({
            success: true,
            message: "Kriteria berhasil ditambahkan",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

const updateCriteria = async (req, res) => {
    try {
        const { id } = req.params;

        const {
            code,
            criteria_name,
            weight,
            type,
            description,
        } = req.body;

        const [result] = await db.query(
            `
            UPDATE criteria
            SET
                code = ?,
                criteria_name = ?,
                weight = ?,
                type = ?,
                description = ?
            WHERE id = ?
            `,
            [
                code,
                criteria_name,
                weight,
                type,
                description,
                id,
            ]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Kriteria tidak ditemukan",
            });
        }

        res.status(200).json({
            success: true,
            message: "Kriteria berhasil diupdate",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

const deleteCriteria = async (req, res) => {
    try {
        const { id } = req.params;

        const [result] = await db.query(
            `
            DELETE FROM criteria
            WHERE id = ?
            `,
            [id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Kriteria tidak ditemukan",
            });
        }

        res.status(200).json({
            success: true,
            message: "Kriteria berhasil dihapus",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

module.exports = {
    getAllCriteria,
    createCriteria,
    updateCriteria,
    deleteCriteria,
};