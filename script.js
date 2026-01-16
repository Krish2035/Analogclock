function setClockTime() {
    const now = new Date();

    // Get time in IST
    const istTime = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Kolkata',
        hour: 'numeric', minute: 'numeric', second: 'numeric',
        hour12: false
    }).formatToParts(now);

    const hours = parseInt(istTime.find(p => p.type === 'hour').value) % 12;
    const minutes = parseInt(istTime.find(p => p.type === 'minute').value);
    const seconds = parseInt(istTime.find(p => p.type === 'second').value);

    // Calculate Degrees
    const secondsDegrees = (seconds / 60) * 360;
    const minutesDegrees = ((minutes / 60) * 360) + ((seconds / 60) * 6);
    const hoursDegrees = ((hours / 12) * 360) + ((minutes / 60) * 30);

    // Apply rotations
    document.querySelector('.second-hand').style.transform = `translateX(-50%) rotate(${secondsDegrees}deg)`;
    document.querySelector('.minute-hand').style.transform = `translateX(-50%) rotate(${minutesDegrees}deg)`;
    document.querySelector('.hour-hand').style.transform = `translateX(-50%) rotate(${hoursDegrees}deg)`;
}

setInterval(setClockTime, 1000);
setClockTime();