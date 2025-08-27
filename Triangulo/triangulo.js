function desenharTriangulo() {
            const linhas = parseInt(document.getElementById("linhas").value);
            const saida = document.getElementById("saida");
            saida.textContent = "";

            if (isNaN(linhas) || linhas < 1) {
                saida.textContent = "Por favor, digite um número válido maior que 0.";
                return;
            }

            for (let i = 1; i <= linhas; i++) {
                saida.textContent += "*".repeat(i) + "\n";
            }
}