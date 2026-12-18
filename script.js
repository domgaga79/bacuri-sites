// CONFIGURE ANTES DE PUBLICAR
const CHECKOUT_URL = "https://api.whatsapp.com/send/?phone=5571993143374&text=Ol%C3%A1%2C+Bacuri+Digital%21+Vi+a+oferta+do+site+profissional+por+R%24+297+com+hospedagem+inclu%C3%ADda+e+quero+contratar.+Pode+me+explicar+os+pr%C3%B3ximos+passos%3F&type=phone_number&app_absent=0";
const WHATSAPP_NUMBER = "5571993143374";

const checkoutBtn = document.getElementById("checkoutBtn");
const whatsappBtn = document.getElementById("whatsappBtn");

checkoutBtn.href = CHECKOUT_URL;

const message = encodeURIComponent(
  "Olá, Bacuri Digital! Vi a oferta do site profissional por R$ 297 com hospedagem incluída e quero contratar. Pode me explicar os próximos passos?"
);
whatsappBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;

document.getElementById("year").textContent = new Date().getFullYear();

document.querySelectorAll('a[href="#oferta"], #checkoutBtn').forEach((el) => {
  el.addEventListener("click", () => {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: "cta_site_297_click" });
  });
});
