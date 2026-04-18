const socket = io();

const contactBtn = document.getElementById('contactBtn');
const masterNumber = document.getElementById('masterNumber');
const menuBtn = document.getElementById('menuBtn');
const tableContent = document.getElementById('tableContent');

contactBtn.onclick = () => {
    masterNumber.style.display = masterNumber.style.display === 'none' ? 'block' : 'none';
};

menuBtn.onclick = () => {
    const password = prompt("Введите пароль:");
    if(password === 'PapaDima2004'){
        const newContent = prompt("Введите новый текст для таблички:");
        if(newContent !== null){
            fetch('/update', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ content: newContent, password })
            });
        }
    } else alert("Неверный пароль");
};

// Подгружаем текущие данные
fetch('/data')
    .then(r => r.json())
    .then(d => tableContent.textContent = d.tableContent);

// Получаем обновления в реальном времени
socket.on('update', content => {
    tableContent.textContent = content;
});