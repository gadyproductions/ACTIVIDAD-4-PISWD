const monthNames = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];

let date = new Date();

// Feriados 
const feriados = {
    "1-1": "Año Nuevo",
    "1-5": "Día del Trabajador",
    "25-5": "Día de la Revolución de Mayo",
    "9-7": "Día de la Independencia",
    "25-12": "Navidad"
}; 

function drawCalendar() {
    const year = date.getFullYear();
    const month = date.getMonth();

    document.getElementById('month').textContent = monthNames[month];
    document.getElementById('year').textContent = year;

    const firstDay = new Date(year, month, 1).getDay(); 
    const totalDays = new Date(year, month + 1, 0).getDate();
    
    // Ajuste para que Lunes sea el primer día 
    const startDay = (firstDay === 0) ? 6 : firstDay - 1; 

    let datesHTML = "";

    // Espacios vacíos del mes anterior
    for (let i = 0; i < startDay; i++) {
        datesHTML += `<div class="calendar__item"></div>`;
    }

    // Días del mes
    for (let day = 1; day <= totalDays; day++) {
        let statusClass = "";
        let titleAttr = "";
        const now = new Date();
        const dateKey = `${day}-${month + 1}`;

        // Marcador día actual 
        if (day === now.getDate() && month === now.getMonth() && year === now.getFullYear()) {
            statusClass = "today";
            titleAttr = `title="Hoy"`;
        }

        // Marcador feriados 
        if (feriados[dateKey]) {
            statusClass += " holiday";
            titleAttr = `title="${statusClass.includes('today') ? 'Hoy - ' : ''}${feriados[dateKey]}"`;
        }

        datesHTML += `<div class="calendar__item ${statusClass}" ${titleAttr}>${day}</div>`;
    }

    document.getElementById('dates').innerHTML = datesHTML;
}

// Navegación segura
document.getElementById('prev-month').addEventListener('click', () => {
    date.setDate(1); 
    date.setMonth(date.getMonth() - 1);
    drawCalendar();
});

document.getElementById('next-month').addEventListener('click', () => {
    date.setDate(1); 
    date.setMonth(date.getMonth() + 1);
    drawCalendar();
});

// Dibujar el calendario al cargar
document.addEventListener('DOMContentLoaded', drawCalendar);