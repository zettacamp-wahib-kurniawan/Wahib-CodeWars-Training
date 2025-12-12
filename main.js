document.addEventListener("DOMContentLoaded", function() {
    const h1 = document.querySelector('h1');
    const p = document.querySelector('p');
    
    h1.setAttribute('original-text', h1.textContent);
    p.setAttribute('original-text', p.textContent);

    h1.textContent = "Halo!";
    p.textContent = "Paragraf ini uji coba.";

    const resetButton = document.getElementById('resetButton');
    resetButton.addEventListener('click', function() {
        h1.textContent = h1.getAttribute('original-text');
        p.textContent = p.getAttribute('original-text');
    });
});