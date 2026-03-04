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
            res.status(500).json({message: 'Erro ao conectar backend Py'});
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
            console.error('Erro ao conectar backend Pyt:', error.message);
            res.status(500).json({message: 'Erro ao conectar backend Pyt'});
        }
    }
});

app.post('/api/auth/validate', async (req, res) => {
    try {
        const response = await axios.post(`${PYTHON_API}/api/auth/validate`,{},
            {
                headers: {
                    'Authorization': req.headers['authorization'],
                    "Content-Type": 'application/json'
                }
            }
        );

        res.status(response.status).json(response.data);
    } catch (error) {
        if (error.response) {
            res.status(error.response.status).json(error.response.data);
        } else {
            console.error('Erro ao conectar backend Pyt:', error.message);
            res.status(500).json({message: 'Erro ao conectar backend Pyt'});
        }
    }
});

// Rota para inserir item
app.post('/api/add-item', async (req, res) => {
    try {
        const response = await axios.post(`${PYTHON_API}/api/add-item`, req.body);
        res.status(response.status).json(response.data);
    } catch (error) {
        if (error.response) {
            res.status(error.response.status).json(error.response.data);
        } else {
            console.error('Erro ao conectar backend Pyt:', error.message);
            res.status(500).json({message: 'Erro ao conectar backend Pyt'});
        }
    }
});

//rota para saida de item  
app.post('/api/remove-item', async (req, res) => {
    try {
        const response = await axios.post(`${PYTHON_API}/api/remove-item`, req.body);
        res.status(response.status).json(response.data);
    } catch (error) {
        if (error.response) {
            res.status(error.response.status).json(error.response.data);
        } else {
            console.error('Erro ao conectar backend Pyt:', error.message);
            res.status(500).json({message: 'Erro ao conectar backend Pyt'});
        }
    }
});

//rota para atualizar item (provisória)
app.post('/api/update-item', async (req, res) => {
    try {
        const response = await axios.post(`${PYTHON_API}/api/update-item`, req.body);
        res.status(response.status).json(response.data);
    } catch (error) {
        if (error.response) {
            res.status(error.response.status).json(error.response.data);
        } else {
            console.error('Erro ao conectar backend Pyt:', error.message);
            res.status(500).json({message: 'Erro ao conectar backend Pyt'});
        }
    }
});

//rota para adicionar fornecedor
app.post('/api/add-supplier', async (req, res) => {
    try {
        const response = await axios.post(`${PYTHON_API}/api/add-supplier`, req.body);
        res.status(response.status).json(response.data);
    } catch (error) {
        if (error.response) {
            res.status(error.response.status).json(error.response.data);
        } else {
            console.error('Erro ao conectar backend Pyt:', error.message);
            res.status(500).json({message: 'Erro ao conectar backend Pyt'});
        }
    }
});

//rota para modificar fornecedor
app.post('/api/update-supplier', async (req, res) => {
    try {
        const response = await axios.post(`${PYTHON_API}/api/update-supplier`, req.body);
        res.status(response.status).json(response.data);
    } catch (error) {
        if (error.response) {
            res.status(error.response.status).json(error.response.data);
        } else {
            console.error('Erro ao conectar backend Pyt:', error.message);
            res.status(500).json({message: 'Erro ao conectar backend Pyt'});
        }
    }
}); 

app.post('/api/get-itens', async (req, res) => {
    try {
        const response = await axios.post(`${PYTHON_API}/api/get-itens`, req.body);
        res.status(response.status).json(response.data);
    } catch (error) {
        if (error.response) {
            res.status(error.response.status).json(error.response.data);
        } else {
            console.error('Erro ao conectar backend Pyt:', error.message);
            res.status(500).json({message: 'Erro ao conectar backend Pyt'});
        }
    }
});

app.post('/api/get-movimentacoes', async (req, res) => {
    try {
        const response = await axios.post(`${PYTHON_API}/api/get-movimentacoes`, req.body);
        res.status(response.status).json(response.data);
    } catch (error) {
        if (error.response) {
            res.status(error.response.status).json(error.response.data);
        } else {
            console.error('Erro ao conectar backend Pyt:', error.message);
            res.status(500).json({message: 'Erro ao conectar backend Pyt'});
        }
    }
});

app.get('/api/get-all-items', async (req, res) => {
    try {
        const response = await axios.get(`${PYTHON_API}/api/get-all-items`);
        res.status(response.status).json(response.data);
    } catch (error) {
        if (error.response) {
            res.status(error.response.status).json(error.response.data);
        } else {
            console.error("Erro ao conectar backend Pyt:", error.message);
            res.status(500).json({ message: "Erro ao conectar backend Pyt" });
        }
    }
});


app.listen(PORT, () => {
    console.log(`🚀 Proxy Node.js rodando em http://localhost:${PORT}`);
});