export function randomInt(maxNumber) {
    return Math.floor(Math.random() * (maxNumber + 1));
}

export function generateRandomColor() {
    const r = randomInt(255);
    const g = randomInt(255);
    const b = randomInt(255);

    return `rgb(${r}, ${g}, ${b})`;
}