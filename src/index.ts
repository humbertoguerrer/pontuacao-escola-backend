import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { prisma } from './lib/prisma';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('API do Pontuador está online!');
});

// Rota para listar todos os times com total de pontos
app.get('/times', async (req, res) => {
    const times = await prisma.time.findMany({
        include: { pontuacoes: true }
    });

    const resultado = times.map((time) => {
        const total = time.pontuacoes.reduce((soma, p) => soma + p.valor, 0);
        return {
            id: time.id,
            nome: time.nome,
            totalPontos: total
        };
    });

    res.json(resultado);
});

// Rota para adicionar pontos a um time
app.post('/pontuar', async (req, res) => {
    const { timeId, valor } = req.body;

    try {
        const novaPontuacao = await prisma.pontuacao.create({
            data: { timeId, valor }
        });

        res.status(201).json(novaPontuacao);
    } catch (error) {
        res.status(400).json({ erro: 'Erro ao adicionar pontuação' });
    }
});

app.post('/remover-pontos', async (req, res) => {
    const { timeId, valor } = req.body;

    try {
        const novaPontuacaoNegativa = await prisma.pontuacao.create({
            data: {
                timeId,
                valor: -Math.abs(valor)  // garante que seja negativo
            }
        });

        res.status(201).json(novaPontuacaoNegativa);
    } catch (error) {
        res.status(400).json({ erro: 'Erro ao remover pontuação' });
    }
});

// (Opcional) Rota para criar novo time
app.post('/times', async (req, res) => {
    const { nome } = req.body;

    try {
        const novoTime = await prisma.time.create({
            data: { nome }
        });

        res.status(201).json(novoTime);
    } catch (error) {
        res.status(400).json({ erro: 'Erro ao criar time' });
    }
});

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});
