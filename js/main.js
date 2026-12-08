// Fecha o menu mobile ao clicar em um link
document.querySelectorAll(".nav a").forEach((link) => {
    link.addEventListener("click", () => {
        const toggle = document.getElementById("menu-toggle");
        if (toggle) toggle.checked = false;
    });
});

// Botões de compra (feedback simples)
document.querySelectorAll(".btn-buy").forEach((btn) => {
    btn.addEventListener("click", () => {
        btn.textContent = "Adicionado!";
        btn.style.background = "#198754";
        setTimeout(() => {
            btn.textContent = "Comprar";
            btn.style.background = "";
        }, 1500);
    });
});

// Formulário de contato
const form = document.getElementById("contact-form");
if (form) {
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const btn = form.querySelector(".btn-submit");
        const original = btn.textContent;
        btn.textContent = "Enviado com sucesso!";
        btn.style.background = "#198754";
        form.reset();
        setTimeout(() => {
            btn.textContent = original;
            btn.style.background = "";
            // Fecha o popup do formulário
            const toggle = document.getElementById("abrir-formulario");
            if (toggle) toggle.checked = false;
        }, 2000);
    });
}
