const navbar = document.querySelector('.header .navbar');

document.querySelector('#menu-btn').onclick = () =>{
    navbar.classList.toggle('active');
}

window.onscroll = () =>{
    navbar.classList.remove('active');
}

document.querySelectorAll('.about .video-container .controls .control-btn').forEach(btn =>{
    btn.onclick = () =>{
        let src = btn.getAttribute('data-src');
        const video = document.querySelector('.about .video-container .video');
        video.src = src;
        video.load();
        video.play();
    }
})

document.querySelector('.newsletter-form').addEventListener('submit', (event) => {
    event.preventDefault();
});