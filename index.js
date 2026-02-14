let display = document.getElementById('display');
const themeToggle = document.getElementById('theme-toggler');
const body = document.body;
const icons = themeToggle.querySelectorAll('i');

function appendNumber(number) {
    if (display.value === 'Error') display.value = '';
    display.value += number;
}

function appendOperator(operator) {
    const lastChar = display.value.slice(-1);
    if (display.value === '' || ['+', '-', '*', '/', '%'].includes(lastChar)) return;
    display.value += operator;
}

function clearDisplay() {
    display.value = '';
}

function deleteLast() {
    if (display.value === 'Error') {
        display.value = '';
    } else {
        display.value = display.value.toString().slice(0, -1);
    }
}

function calculate() {
    try {
        if (display.value === '') return;
        let result = eval(display.value);
        if (!isFinite(result) || isNaN(result)) {
            display.value = 'Error';
        } else {
            display.value = result;
        }
    } catch (error) {
        display.value = 'Error';
    }
}

themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark');

    icons.forEach(icon => {
        icon.classList.toggle('active');
    });

    const isDark = body.classList.contains('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

window.onload = () => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') { 
        body.classList.add('dark');
        icons[0].classList.remove('active');
        icons[1].classList.add('active');
    }
}

document.addEventListener('keydown', (event) => { 
    const key = event.key;
    if (!isNaN(key) || key === '.') appendNumber(key);
    else if (['+', '-', '*', '/', '%'].includes(key)) appendOperator(key);
    else if (key === 'Enter' || key === '=') calculate();
    else if (key === 'Backspace') deleteLast();
    else if (key === 'Escape') clearDisplay();
});