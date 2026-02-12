// server.js
const express = require('express');
const cors = require('cors');
const axios = require('axios');
const app = express();




app.use(cors());
app.use(express.json());

let leads = []; // Local memory storage for simplicity

const WEBHOOK_URL = "https://webhook.site/5bded767-7532-40a6-9b58-842dc91765b9"; // Unga ID correct ah iruku

app.post('/api/leads', async (req, res) => {
    // Frontend-la irunthu vara ella data-vum inga edukkurom
    const { name, email, phone, company, message, source } = req.body;
    
    if (!name || !email) {
        return res.status(400).json({ error: "Name and Email are required" });
    }

    // Full object create panrom (Idhula Phone, Company ellam ulla iruku)
    const newLead = {
        id: Date.now().toString(),
        ...req.body, // ...req.body use panrathala ella fields-um inga vandhurum
        created_at: new Date().toISOString()
    };

    leads.push(newLead);

    // Part 3: Webhook Integration (CORRECTED)
    try {
        // Maatram: Ippo motha 'newLead' data-vum anupurom
        await axios.post(WEBHOOK_URL, newLead);
        
        console.log("Webhook data sent successfully:", newLead); // Console-la check panna
        res.status(201).json({ message: "Lead saved and Webhook triggered!", lead: newLead });
    } catch (error) {
        console.error("Webhook Error:", error.message);
        res.status(201).json({ message: "Lead saved, but Webhook failed", lead: newLead });
    }
});

app.get('/api/leads', (req, res) => res.json(leads));




app.listen(5000, () => console.log('Server running on port 5000'));