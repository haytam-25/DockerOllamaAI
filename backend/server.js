const express = require("express");
const app = express();
const PORT = 3000;

// makes it possible to receive JSON bodies
app.use(express.json());
// Endpoint for the messages
app.post("/api/chat", async (req, res) => {
    const message = req.body.message;
    try {
        const response = await fetch("http://ollama:11434/api/generate",{
        method:"POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            model: "qwen2.5:0.5b",
            prompt: message,
            stream: false
        })
        })
        if (!response.ok) {
            throw new Error(`Error de Ollama: ${response.status}`);
        }
        const data = await response.json();
        res.json({
            answer: data.response
        });
    } catch (error) {
        res.status(500).json({
            answer: "Error calling ia"
        });
        console.error("error ", error)
    }
});
// start the server
app.listen(PORT, "0.0.0.0", () => {
    console.log(`Backend listening in port ${PORT}`);
});
