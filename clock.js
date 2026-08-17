const clock = document.getElementById
("clock");

for (let i = 1; i <= 12; i++) {
    const number = document.createElement
    ("div");

    number.className = "number";

    number.style.transform = `rotate(${i * 30}deg)`;

    number.innerHTML = `<span
    style="tranform:rotate(${-i * 30}deg);
    display:inline-block;">${i}</span>`;

    clock.appendChild(number);
}

function updateClock() {
    const now = new Date();

    let h = now.getHours();
    let m = now.getMinutes();
    let s = now.getSeconds();

    const ampm = h >= 12 ? "PM" : "AM";

    let displayHour = h % 12;
    displayHour = displayHour ?
    displayHour : 12;

    const hourDeg = (h % 12) * 30 + m * 0.5;
    const minutesDeg = m * 6 + s * 0.1;
    const secondDeg = s * 6;

    document.getElementById("hour").style.transform = 
    `translateX(-50%) rotate(${hourDeg}deg)`;

    document.getElementById("minute").style.transform = 
    `translateX(-50%) rotate(${minutesDeg}deg)`;

    document.getElementById("second").style.transform = 
    `translateX(-50%) rotate(${secondDeg}deg)`;
}

updateClock();

setInterval(updateClock, 1000);