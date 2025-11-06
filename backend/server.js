import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

const API_KEY = "SUA_API_KEY_AQUI";

app.get("/api/clima", async (req, res) => {
  const cidade = req.query.cidade;

  // 
  if (!cidade) {
    return res.status(400).json({ erro: "O nome da cidade é obrigatório!" });
  }

  try {
    const resposta = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${cidade}&appid=${API_KEY}&lang=pt_br&units=metric`
    );

    if (!resposta.ok) {
      return res.status(404).json({ erro: "Cidade não encontrada!" });
    }

    const dados = await resposta.json();
    res.json({
      cidade: dados.name,
      temperatura: dados.main.temp,
      descricao: dados.weather[0].description,
      pais: dados.sys.country,
    });
  } catch (erro) {
    res.status(500).json({ erro: "Erro ao buscar dados do clima." });
  }
});

app.listen(PORT, () => console.log(`Servidor rodando em http://localhost:${PORT}`));
