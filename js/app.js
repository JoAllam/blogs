document.addEventListener("DOMContentLoaded", () => {
    let button = document.getElementById('more');
    button.addEventListener('click', () => {
        let firstHidden = document.querySelector('.hidden');
        firstHidden.classList.remove('hidden');
        AOS.refreshHard();
        firstHidden = document.querySelector('.hidden');
        if(!firstHidden) {
            button.classList.add('hidden');
        }
    })

    let menu = document.getElementById("menu");
    let nav = document.querySelector('nav');
    menu.addEventListener('click', () => {
        nav.classList.toggle('appear');
    })
})