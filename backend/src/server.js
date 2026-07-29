require("dotenv").config();

const app = require("./app");

const PORT = process.env.PORT || 3001;

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Cat Food TOPSIS API is running 🚀",
        version: "1.0.0",
    });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});