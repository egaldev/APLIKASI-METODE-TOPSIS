const db = require("../config/db");

// GET ALL
const getAllScores = async (req, res) => {
    try {
        const [rows] = await db.query(`
            SELECT
                alternative_scores.id,
                alternatives.product_name,
                criteria.criteria_name,
                alternative_scores.score
            FROM alternative_scores
            JOIN alternatives
                ON alternatives.id = alternative_scores.alternative_id
            JOIN criteria
                ON criteria.id = alternative_scores.criteria_id
            ORDER BY alternative_scores.id ASC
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
const createScore = async (req, res) => {
    try {
        const {
            alternative_id,
            criteria_id,
            score,
        } = req.body;

        await db.query(
            `
                INSERT INTO alternative_scores
                (
                    alternative_id,
                    criteria_id,
                    score
                )
                VALUES (?, ?, ?)
                ON DUPLICATE KEY UPDATE
                score = VALUES(score)
                `,
            [
                alternative_id,
                criteria_id,
                score,
            ]
        );

        res.status(201).json({
            success: true,
            message: "Nilai berhasil ditambahkan",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// UPDATE
const updateScore = async (req, res) => {
    try {
        const { id } = req.params;

        const {
            alternative_id,
            criteria_id,
            score,
        } = req.body;

        const [result] = await db.query(
            `
            UPDATE alternative_scores
            SET
                alternative_id = ?,
                criteria_id = ?,
                score = ?
            WHERE id = ?
            `,
            [
                alternative_id,
                criteria_id,
                score,
                id,
            ]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Data tidak ditemukan",
            });
        }

        res.status(200).json({
            success: true,
            message: "Nilai berhasil diupdate",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// DELETE
const deleteScore = async (req, res) => {
    try {
        const { id } = req.params;

        const [result] = await db.query(
            `
            DELETE FROM alternative_scores
            WHERE id = ?
            `,
            [id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Data tidak ditemukan",
            });
        }

        res.status(200).json({
            success: true,
            message: "Nilai berhasil dihapus",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

module.exports = {
    getAllScores,
    createScore,
    updateScore,
    deleteScore,
};