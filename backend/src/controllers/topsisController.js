const db = require("../config/db");

const calculateTopsis = async (req, res) => {
    try {

        // =========================
        // GET DATA
        // =========================

        const [criteria] = await db.query(`
            SELECT *
            FROM criteria
            ORDER BY id ASC
        `);

        const [alternatives] = await db.query(`
            SELECT *
            FROM alternatives
            ORDER BY id ASC
        `);

        const [scores] = await db.query(`
            SELECT *
            FROM alternative_scores
            ORDER BY alternative_id ASC
        `);

        // =========================
        // DECISION MATRIX
        // =========================

        const decisionMatrix = {};

        alternatives.forEach((alternative) => {
            decisionMatrix[alternative.id] = {};
        });

        scores.forEach((score) => {

            decisionMatrix[
                score.alternative_id
            ][
                score.criteria_id
            ] = Number(score.score);

        });

        // =========================
        // NORMALIZATION DIVIDER
        // =========================

        const normalizationDivider = {};

        criteria.forEach((criterion) => {

            let total = 0;

            alternatives.forEach((alternative) => {

                const value =
                    decisionMatrix[
                    alternative.id
                    ][
                    criterion.id
                    ];

                total += Math.pow(value, 2);

            });

            normalizationDivider[
                criterion.id
            ] = Math.sqrt(total);

        });

        // =========================
        // NORMALIZED MATRIX
        // =========================

        const normalizedMatrix = {};

        alternatives.forEach((alternative) => {

            normalizedMatrix[
                alternative.id
            ] = {};

            criteria.forEach((criterion) => {

                const value =
                    decisionMatrix[
                    alternative.id
                    ][
                    criterion.id
                    ];

                normalizedMatrix[
                    alternative.id
                ][
                    criterion.id
                ] =
                    value /
                    normalizationDivider[
                    criterion.id
                    ];

            });

        });

        // =========================
        // WEIGHTED NORMALIZED MATRIX
        // =========================

        const weightedMatrix = {};

        alternatives.forEach((alternative) => {

            weightedMatrix[
                alternative.id
            ] = {};

            criteria.forEach((criterion) => {

                weightedMatrix[
                    alternative.id
                ][
                    criterion.id
                ] =
                    normalizedMatrix[
                    alternative.id
                    ][
                    criterion.id
                    ] *
                    Number(
                        criterion.weight
                    );

            });

        });

        // =========================
        // IDEAL POSITIVE & NEGATIVE
        // =========================

        const idealPositive = {};
        const idealNegative = {};

        criteria.forEach((criterion) => {

            const values = alternatives.map((alternative) =>
                weightedMatrix[
                alternative.id
                ][
                criterion.id
                ]
            );

            if (criterion.type === "benefit") {

                idealPositive[
                    criterion.id
                ] = Math.max(...values);

                idealNegative[
                    criterion.id
                ] = Math.min(...values);

            } else {

                idealPositive[
                    criterion.id
                ] = Math.min(...values);

                idealNegative[
                    criterion.id
                ] = Math.max(...values);

            }

        });

        // =========================
        // DISTANCE
        // =========================

        const distancePositive = {};
        const distanceNegative = {};

        alternatives.forEach((alternative) => {

            let dPlus = 0;
            let dMinus = 0;

            criteria.forEach((criterion) => {

                const value =
                    weightedMatrix[
                    alternative.id
                    ][
                    criterion.id
                    ];

                dPlus += Math.pow(
                    value -
                    idealPositive[
                    criterion.id
                    ],
                    2
                );

                dMinus += Math.pow(
                    value -
                    idealNegative[
                    criterion.id
                    ],
                    2
                );

            });

            distancePositive[
                alternative.id
            ] = Math.sqrt(dPlus);

            distanceNegative[
                alternative.id
            ] = Math.sqrt(dMinus);

        });

        // =========================
        // PREFERENCE VALUE
        // =========================

        const preferenceValues = [];

        alternatives.forEach((alternative) => {

            const dPlus =
                distancePositive[
                alternative.id
                ];

            const dMinus =
                distanceNegative[
                alternative.id
                ];

            const preference =
                dMinus /
                (dMinus + dPlus);

            preferenceValues.push({
                alternative_id: alternative.id,
                product_name: alternative.product_name,
                preference_value: preference,
            });

        });

        // =========================
        // RANKING
        // =========================

        const ranking =
            preferenceValues
                .sort(
                    (a, b) =>
                        b.preference_value -
                        a.preference_value
                )
                .map((item, index) => ({
                    rank: index + 1,
                    ...item,
                }));

        // =========================
        // RESPONSE
        // =========================

        res.status(200).json({
            success: true,
            ranking,
            idealPositive,
            idealNegative,
            distancePositive,
            distanceNegative,
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }
};

module.exports = {
    calculateTopsis,
};