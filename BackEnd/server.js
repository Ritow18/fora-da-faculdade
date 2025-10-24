const express = require('express');
const cors = require('cors'); 
const axios = require('axios');

const app = express();
const PORT = 3000;
const PYTHON_API = 'http://127.0.0.1:5000';

app.use(cors());
app.use(express.json());

// Registro
app.post('/api/auth/register', async (req, res) => {
    try {
        const response = await axios.post(`${PYTHON_API}/api/auth/register`, req.body);
        res.status(response.status).json(response.data);
    } catch (error) {
        if (error.response) {
            res.status(error.response.status).json(error.response.data);
        } else {
            console.error('Erro ao conectar backend Python:', error.message);
            res.status(500).json({message: 'Erro ao conectar backend Python'});
        }
    }
});

// Login
app.post('/api/auth/login', async (req, res) => {
    try {
        const response = await axios.post(`${PYTHON_API}/api/auth/login`, req.body);
        res.status(response.status).json(response.data);
    } catch (error) {
        if (error.response) {
            res.status(error.response.status).json(error.response.data);
        } else {
            console.error('Erro ao conectar backend Python:', error.message);
            res.status(500).json({message: 'Erro ao conectar backend Python'});
        }
    }
});

app.listen(PORT, () => {
    console.log(`🚀 Proxy Node.js rodando em http://localhost:${PORT}`);
});
