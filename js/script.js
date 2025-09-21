document.querySelector("#gerarQrCode").addEventListener("click", () => {
  const resultado = document.querySelector(".resultado");
  const image = document.querySelector("img");

  document.querySelector("#gerarQrCode").innerText = "Gerando código";

  image.setAttribute(
    "src",
    `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${
      document.querySelector("#conteudo").value
        ? document.querySelector("#conteudo").value
        : "Example"
    }`
  );
  image.addEventListener("load", () => {
    resultado.setAttribute("style", "display: flex");
    document.querySelector("#gerarQrCode").innerText = "Gerar QR Code";
  });
});
