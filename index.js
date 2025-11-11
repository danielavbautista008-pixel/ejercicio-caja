document.addEventListener('DOMContentLoaded', function () {
    const boton = document.getElementById('rotar');

    boton.addEventListener('click', function () {
        const c1 = document.querySelector('.c1');
        const c2 = document.querySelector('.c2');
        const c3 = document.querySelector('.c3');
        const c4 = document.querySelector('.c4');
        

        const col1 = getComputedStyle(c1).backgroundColor;
        const col2 = getComputedStyle(c2).backgroundColor;
        const col3 = getComputedStyle(c3).backgroundColor;
        const col4 = getComputedStyle(c4).backgroundColor;
        const num1 = c1.textContent;

        const num2 = c2.textContent;
        const num3 = c3.textContent;
        const num4 = c4.textContent;


        c2.style.backgroundColor = col1;
        c4.style.backgroundColor = col2;
        c3.style.backgroundColor = col4;
        c1.style.backgroundColor = col3;

        c2.textContent = num1;
        c4.textContent = num2;
        c3.textContent = num4;
        c1.textContent = num3;
        
    });
});
