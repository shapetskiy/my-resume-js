console.log("Скрипт загружен успешно!");

const spotifyButton = document.getElementById("spotify-btn");
const themeButton = document.getElementById("theme-btn");

const noProjectsMessage = document.getElementById("no-projects");

const projectForm = document.getElementById("project-form");
const cardDeleteButtons = document.getElementsByClassName("delete-btn");

const storedProjects = localStorage.getItem('myProjects');

const myProjects = storedProjects ? JSON.parse(storedProjects) : [
    { title: "Сайт-портфолио", description: "Мой самый первый проект на HTML/CSS" },
    { title: "Тестовое задание", description: "Верстка макета средней сложности" },
    { title: "Приложение на JS", description: "Интерактивный список дел" }
];

const holder = document.getElementById('projects-holder');

projectForm.addEventListener("submit", function(event) {
    event.preventDefault();
    const titleInput = document.getElementById("project-name");
    const descriptionInput = document.getElementById("desc-input");
    if(titleInput.value.trim() === "" || descriptionInput.value.trim() === "") {
        alert("Пожалуйста, заполните все поля формы.");
        return;
    }
    const newProject = {
        title: titleInput.value,
        description: descriptionInput.value
    };
    myProjects.push(newProject);

    localStorage.setItem('myProjects', JSON.stringify(myProjects));

    createProjectCard(newProject);

    updateNoProjectsMessage();

    projectForm.reset();
});

function updateNoProjectsMessage() {
    if(myProjects.length === 0) {
        noProjectsMessage.style.display = "block";
    } else {
        noProjectsMessage.style.display = "none";
    }
}

function createProjectCard(project) {
    const projectCard = document.createElement('div');
    
    // Твоя логика темы
    if(document.body.classList.contains("white-theme")) {
        projectCard.classList.add('project-card', 'white-theme');
    } else {
        projectCard.classList.add('project-card');
    }

    projectCard.innerHTML = `
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <button class="delete-btn">Удалить</button>
    `;

    // --- ЛОГИКА УДАЛЕНИЯ ---
    const deleteBtn = projectCard.querySelector('.delete-btn');
    deleteBtn.addEventListener('click', () => {
        // 1. Удаляем из HTML
        projectCard.remove();

        // 2. Удаляем из массива myProjects
        // Находим индекс проекта в массиве по его названию
        const index = myProjects.indexOf(project);
        if (index > -1) {
            myProjects.splice(index, 1); // Удаляем 1 элемент по этому индексу
        }

        // 3. Обновляем LocalStorage, чтобы изменения сохранились
        localStorage.setItem('myProjects', JSON.stringify(myProjects));

        updateNoProjectsMessage();
    });
    // -----------------------

    holder.appendChild(projectCard);
}

myProjects.forEach(project => {
    createProjectCard(project);
});

updateNoProjectsMessage();

spotifyButton.addEventListener("click", function() {
    alert("Переходим в Spotify?");
});

themeButton.addEventListener("click", function() {
    document.body.classList.toggle("white-theme");
    document.querySelector(".container").classList.toggle("white-theme");
    document.querySelectorAll(".project-card").forEach(card => {
        card.classList.toggle("white-theme");
    });
    document.querySelectorAll("input").forEach(input => {
        input.classList.toggle("white-theme");
    });
});