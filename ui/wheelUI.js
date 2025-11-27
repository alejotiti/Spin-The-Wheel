import { fillColors } from "../logic/wheelLogic.js";

export function updateWheelVisual(wheel, colorsArray, sectorCount, maxSectorCount, minSectorCount) {
    if (sectorCount > maxSectorCount || sectorCount < minSectorCount) {
        sectorCount = maxSectorCount;
    }

    fillColors(colorsArray, maxSectorCount);

    const anglePerSector = 360 / sectorCount;
    const stops = [];

    for (let i = 0; i < sectorCount; i++) {
        const start = i * anglePerSector;
        const end = (i + 1) * anglePerSector;
        const color = colorsArray[i];
        stops.push(`${color} ${start}deg ${end}deg`);
    }

    wheel.style.background = `conic-gradient(${stops.join(",")})`;
}