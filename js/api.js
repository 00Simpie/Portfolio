// api.js — haalt een willekeurige tip op (Advice Slip API)

const tipStatus = document.querySelector("#tip-status");
const tipTekst = document.querySelector("#tip-tekst");
const tipTemplate = document.querySelector("#tip-sjabloon");

function toonTipStatus(tekst) {
  if (tipStatus) {
    tipStatus.textContent = tekst;
    tipStatus.hidden = false;
  }
  if (tipTekst) {
    tipTekst.replaceChildren();
  }
}

async function laadTip() {
  toonTipStatus("Tip wordt geladen…");

  try {
    const response = await fetch("https://api.adviceslip.com/advice");
    if (!response.ok) throw new Error("API niet bereikbaar");

    const data = await response.json();
    const advice = data?.slip?.advice;

    if (!advice) {
      toonTipStatus("Geen tip gevonden.");
      return;
    }

    tipStatus.hidden = true;

    const clone = tipTemplate.content.cloneNode(true);
    clone.querySelector("p").textContent = advice; // tekst veilig zetten
    tipTekst.appendChild(clone);
  } catch (error) {
    console.error(error);
    toonTipStatus("Kon de tip niet laden. Probeer later opnieuw.");
  }
}

laadTip();