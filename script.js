const prevBtn = document.querySelector('.slider-button');
const nextBtn = document.querySelector('.slider-button.revers-imeg');
const sliderGrid = document.querySelector('.slider-grid');


// Зміна значення 300 на ширину одного слайда, якщо потрібно
const scrollAmount = 300;

prevBtn.addEventListener('click', () => {
    sliderGrid.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    console.log('left');
});

nextBtn.addEventListener('click', () => {
    sliderGrid.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    console.log('right');
});


const exFirst = document.querySelector('#exchange-first-value');
const exSecond = document.querySelector('#exchange-second-value');
const exBtn = document.querySelector('.exchange-button');

exBtn.addEventListener('click', () => {
    const rate = 30; // Наприклад, курс обміну
    const result = exFirst.value * rate;
    exSecond.value = result;
    console.log(`Converted value: ${result}`);
});

const headerAct = document.querySelector('.header-action');
const headerActBtn = document.createElement('button');
headerActBtn.classList.add('none')
headerAct.append(headerActBtn);


for (let i = 0; i < 3; i++) {
    const headerActBtndiv = document.createElement('div');
    headerActBtndiv.classList.add('line');
    headerActBtn.append(headerActBtndiv);
}

const bodyloop = document.querySelector('.none');
bodyloop.addEventListener('click', () => {
    document.querySelector('.heade-action-button').style.display = 'flex';
})


const closeModule = document.querySelector('.close-module');
closeModule.addEventListener('click', () => {
    document.querySelector('.heade-action-button').style.display = 'none';
})


