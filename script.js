window.addEventListener("load", () => {
    alert("¡Bienvenido a mi galería de mascotas 🐾!");
});


const toggleBtn = document.getElementById("toggle-info");

if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
        const descriptions = document.querySelectorAll(".pet-info p");

        descriptions.forEach(desc => {
            desc.classList.toggle("hidden");
        });

        toggleBtn.textContent =
            toggleBtn.textContent === "Ocultar descripciones"
                ? "Mostrar descripciones"
                : "Ocultar descripciones";
    });
}
