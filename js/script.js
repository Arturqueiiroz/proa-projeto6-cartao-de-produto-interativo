// Selecionando todos os círculos de cores e imagens
const circles = document.querySelectorAll(".circle");
const shoeImages = document.querySelectorAll(".main-images img");

// Adicionando um evento de clique em cada círculo
circles.forEach(circle => {
    circle.addEventListener("click", (e) => {
        
        // 1. Remove a classe 'active' de TODOS os círculos
        circles.forEach(c => c.classList.remove("active"));
        
        // 2. Adiciona a classe 'active' APENAS no círculo que foi clicado
        e.target.classList.add("active");

        // 3. Captura o ID do círculo clicado (ex: 'blue', 'pink', 'yellow')
        let idColor = e.target.id;
        
        // 4. Remove a classe 'active' de TODAS as imagens
        shoeImages.forEach(img => img.classList.remove("active"));
        
        // 5. Adiciona a classe 'active' apenas à imagem que tem a classe igual ao ID clicado
        document.querySelector(`.main-images img.${idColor}`).classList.add("active");
    });
});