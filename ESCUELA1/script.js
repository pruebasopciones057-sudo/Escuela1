function loadSection(fileName) {

  const contentArea = document.getElementById('content-area');

  contentArea.style.opacity = '0';

  setTimeout(() => {

    fetch(fileName)
      .then(response => {
        if (!response.ok) throw new Error("Archivo no encontrado");
        return response.text();
      })
      .then(data => {
        contentArea.innerHTML = data;
        contentArea.style.opacity = '1';
        window.scrollTo(0, 0);
      })
      .catch(() => {
        contentArea.innerHTML = `
          <div style="text-align:center; padding:100px; color:red;">
            <h2>Error al cargar sección</h2>
          </div>
        `;
        contentArea.style.opacity = '1';
      });

  }, 300);
}

/* HEADER FIJO (MEJOR SEPARADO) */
function loadIntoHeader() {
    fetch('secciones/header.html')
        .then(res => res.text())
        .then(data => {
            document.body.insertAdjacentHTML('afterbegin', data);
        });
}

/* EFECTO SCROLL */
window.addEventListener('scroll', () => {
    const header = document.querySelector('.main-header');
    if (header) {
        header.classList.toggle('scrolled', window.scrollY > 50);
    }
});

/* INICIO DE LA WEB */
document.addEventListener("DOMContentLoaded", () => {
    loadIntoHeader();
    loadSection('secciones/presentacion.html');
});