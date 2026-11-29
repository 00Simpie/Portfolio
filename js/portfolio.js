// portfolio.js — laadt projecten uit JSON en toont kaartjes

const container = document.querySelector("#projecten");
const statusEl = document.querySelector("#projecten-status");
const template = document.querySelector("#project-kaart");

function toonStatus(tekst) {
  if (statusEl) {
    statusEl.textContent = tekst;
    statusEl.hidden = false;
  }
  if (container) container.innerHTML = "";
}

function verbergStatus() {
  if (statusEl) statusEl.hidden = true;
}

async function laadProjecten() {
  toonStatus("Projecten worden geladen…");

  try {
    const response = await fetch("json/projecten.json");
    if (!response.ok) {
      throw new Error("Kon projecten niet laden");
    }

    const projecten = await response.json();

    if (!projecten || projecten.length === 0) {
      toonStatus("Er zijn nog geen projecten.");
      return;
    }

    verbergStatus();
    container.innerHTML = "";

    projecten.forEach((project) => {
      const clone = template.content.cloneNode(true);

      const link = clone.querySelector("a");
      const img = clone.querySelector("img");
      const titel = clone.querySelector("h2");
      const samenvatting = clone.querySelector("p");

      link.href = project.link;
      img.src = project.afbeelding;
      img.alt = project.alt;
      img.width = 600;
      img.height = 450;
      titel.textContent = project.titel;
      samenvatting.textContent = project.samenvatting;

      container.appendChild(clone);
    });
  } catch (error) {
    console.error(error);
    toonStatus("Er ging iets mis bij het laden van de projecten.");
  }
}

laadProjecten();