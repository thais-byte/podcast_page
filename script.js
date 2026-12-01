// Sala compartilhada de gravação. As participantes precisam abrir o mesmo link.
const JITSI_ROOM = "PodcastUnBDireito_TeoriaGeraldoEstado_Jellinek_2026";

document.getElementById("startCall").addEventListener("click", () => {
  const roomUrl = `https://meet.jit.si/${JITSI_ROOM}`;
  window.open(roomUrl, "_blank", "noopener,noreferrer");
});

// Menu responsivo para celulares.
const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");
menuToggle.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
});
navigation.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

/*
  PARA ADICIONAR OS VÍDEOS REAIS:
  1. Abra este arquivo e procure por "EPISÓDIOS".
  2. Troque os títulos provisórios e os hrefs no index.html pelos links do YouTube.
  3. Para incorporar vídeos na própria página, use o formato:
     https://www.youtube-nocookie.com/embed/ID_DO_VIDEO
  Os cartões iniciais são apenas espaços reservados, pois os links dos episódios
  anteriores ainda não foram fornecidos.
*/
