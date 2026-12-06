
document.addEventListener("DOMContentLoaded", () => {

    // ==========================================
    // PERGUNTAS FREQUENTES
    // ==========================================

    const faqItems = document.querySelectorAll(".faq-item");

    faqItems.forEach(item => {

        const question = item.querySelector(".faq-question");

        question.addEventListener("click", () => {

            const isActive = item.classList.contains("active");

            // Fecha todas as perguntas
            faqItems.forEach(faq => {

                faq.classList.remove("active");

                const button = faq.querySelector(".faq-question");

                button.setAttribute("aria-expanded", "false");

            });

            // Abre somente a pergunta selecionada
            if (!isActive) {

                item.classList.add("active");

                question.setAttribute("aria-expanded", "true");

            }

        });

    });


    // ==========================================
    // SISTEMA DE CURTIDAS
    // ==========================================

    const likeButtons = document.querySelectorAll(".comment-like");

    likeButtons.forEach(button => {

        button.addEventListener("click", () => {

            const count = button.querySelector(".like-count");

            if (!count) return;

            let likes = Number(count.textContent);

            const alreadyLiked = button.classList.contains("liked");

            if (alreadyLiked) {

                // Retira a curtida
                likes--;

                button.classList.remove("liked");

                button.setAttribute("aria-pressed", "false");

            } else {

                // Adiciona a curtida
                likes++;

                button.classList.add("liked");

                button.setAttribute("aria-pressed", "true");

            }

            count.textContent = likes;

        });

    });


    // ==========================================
    // FORMULÁRIO DE CONTATO
    // ==========================================

    const contactForm = document.getElementById("contactForm");

    if (contactForm) {

        contactForm.addEventListener("submit", event => {

            event.preventDefault();

            const name = document
                .getElementById("community-name")
                .value
                .trim();

            const feedback = document.getElementById("form-feedback");

            feedback.textContent =
                `Obrigada, ${name}! Sua mensagem foi preenchida com sucesso.`;

            contactForm.reset();

        });

    }

});
