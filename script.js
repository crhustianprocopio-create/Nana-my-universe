function abrirPresente() {
  const inicio = document.getElementById("inicio");
  const mensagem = document.getElementById("mensagem");

  // animação de buraco negro
  inicio.classList.add("blackhole");

  setTimeout(() => {
    inicio.classList.remove("active");
    mensagem.classList.add("active");

    // texto aparecendo aos poucos
    const spans = document.querySelectorAll(".texto-romantico span");
    spans.forEach((span, index) => {
      setTimeout(() => {
        span.classList.add("show");
      }, index * 800);
    });

  }, 2000);
}