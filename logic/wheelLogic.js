import { generateRandomColor, randomInt } from "../logic/random.js";

export function fillColors(colorsArray, maxSectorCount) {
    const colorsArrayLength = colorsArray.length;
    
    for (let i = colorsArrayLength; i < maxSectorCount; i++) {
        colorsArray.push(generateRandomColor());
    }
}

let currentRotation = 0;

export function spinCalc(wheel, colorsArray, sectorCount) {
    const EXTRA_SPINS = 3;
    const randomOffset = randomInt(360);

    currentRotation += EXTRA_SPINS * 360 + randomOffset;
    wheel.style.transform = `rotate(${currentRotation}deg)`;

    const anglePerSector = 360 / sectorCount;

    let rotation = currentRotation % 360;

    const sliceAngle = 360 - rotation;

    let sectorIndex = Math.floor(sliceAngle / anglePerSector);
    if (sectorIndex >= sectorCount) sectorIndex = sectorCount - 1;

    const selectedColor = colorsArray[sectorIndex];
    return selectedColor;
}