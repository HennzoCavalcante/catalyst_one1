
document.addEventListener("DOMContentLoaded", () => {

    // ELEMENTOS
    const container = document.getElementById("authContainer");
    const switchButton = document.getElementById("switchButton");

    const welcomeTitle = document.getElementById("welcomeTitle");
    const welcomeText = document.getElementById("welcomeText");

    const formTitle = document.getElementById("formTitle");
    const submitButton = document.getElementById("submitButton");

    const nameField = document.getElementById("name");
    const emailField = document.getElementById("email");
    const passwordField = document.getElementById("password");

    const authForm = document.getElementById("authForm");
    const forgotLink = document.getElementById("forgotLink");

    let isRegister = false;


    // ALTERNAR LOGIN E CADASTRO
    switchButton.addEventListener("click", () => {

        isRegister = !isRegister;

        container.classList.toggle("register-mode", isRegister);

        if (isRegister) {

            // CADASTRO
            formTitle.textContent = "Registrar";
            submitButton.textContent = "Registrar";

            welcomeTitle.textContent = "Olá, seja bem-vindo(a)!";
            welcomeText.textContent = "Não tem uma conta?";

            switchButton.textContent = "Login";

            emailField.required = true;
            passwordField.autocomplete = "new-password";

        } else {

            // LOGIN
            formTitle.textContent = "Login";
            submitButton.textContent = "Login";

            welcomeTitle.textContent = "Olá, seja bem-vindo(a)!";
            welcomeText.textContent = "Não tem uma conta?";

            switchButton.textContent = "Register";

            emailField.required = false;
            passwordField.autocomplete = "current-password";

        }

    });


    // RECUPERAR SENHA
    forgotLink.addEventListener("click", (event) => {

        event.preventDefault();

        alert("Entre em contato com o suporte para recuperar sua senha.");

    });


    // FINALIZAR LOGIN OU CADASTRO
    authForm.addEventListener("submit", (event) => {

        event.preventDefault();

        const nome = nameField.value.trim();
        const email = emailField.value.trim();
        const senha = passwordField.value;

        // VALIDAR NOME E SENHA
        if (!nome || !senha) {

            alert("Preencha todos os campos.");
            return;

        }

        // VALIDAR EMAIL NO CADASTRO
        if (isRegister && !email) {

            alert("Informe seu e-mail.");
            return;

        }

        // MENSAGEM DE SUCESSO
        alert("Tudo certo! Seu login foi realizado com sucesso. Seja bem-vindo(a) à Catalyst One!");

        // REDIRECIONAR PARA A PÁGINA INICIAL
        window.location.replace("./Inicio.html");

    });

});
