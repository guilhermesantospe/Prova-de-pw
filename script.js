document.getElementById("form-clima").addEventListener("submit", async (e) => {
  e.preventDefault();

  const cidade = document.getElementById("cidade").value.trim();
  const resultado = document.getElementById("resultado");

  if (!cidade) {
    resultado.textContent = " Digite o nome de uma cidade!";
    return;
  }

  resultado.textContent = " Buscando...";

  try {
    const resposta = await fetch(`http://localhost:3000/api/clima?cidade=${cidade}`);
    const dados = await resposta.json();

    if (dados.erro) {
      resultado.textContent = ` ${dados.erro}`;
    } else {
      resultado.innerHTML = `
        🌆 <strong>${dados.cidade}, ${dados.pais}</strong><br>
        🌡️ Temperatura: ${dados.temperatura}°C<br>
        ☁️ Clima: ${dados.descricao}
      `;
    }
  } catch (erro) {
    resultado.textContent = " Erro ao conectar com o servidor.";
  }
});
