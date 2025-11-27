import { MAX_ABSOLUTE_SECTOR_COUNT, MIN_SECTOR_COUNT, MAX_SPEED, MIN_SPEED } from "./constants/limits.js";
import { velocityToMs } from "./logic/math.js";
import { showToast } from "./ui/toast.js";
import { saveSpinInLog } from "./ui/log.js";
import { copyColor } from "./ui/copy.js";
import { updateWheelVisual } from "./ui/wheelUI.js";
import { spinCalc } from "./logic/wheelLogic.js";
import { UI, IDENTIFIERS} from "./ui/data.js";

updateWheelVisual(UI.wheel, IDENTIFIERS.CONSTANTS.allColors, IDENTIFIERS.VARIABLES.sectorCount, IDENTIFIERS.VARIABLES.maxSectorCount, MIN_SECTOR_COUNT);
UI.amount.value = IDENTIFIERS.VARIABLES.sectorCount;

UI.logInner.addEventListener("click", (event) => {
    if (event.target.classList.contains("color-code")) {
        copyColor(event.target.textContent.trim(), UI.copyNotification, UI.warningToast);
    }
});

UI.wheel.addEventListener("click", () => {
    spinWheel();
});

document.addEventListener("keydown", (event) => {
    if (event.code === "Space") {
        spinWheel();
    }
});

UI.amount.addEventListener("focus", () => {
    UI.amount.select();
});

UI.settingInputs.forEach(input => {
    input.addEventListener("focus", () => {
        input.select();
    });
});

UI.amount.addEventListener("input", () => {
    const raw = UI.amount.value;

    if (!/^\d+$/.test(raw) && raw.trim() !== "") {
        UI.amount.value = IDENTIFIERS.VARIABLES.sectorCount;
        showToast("warn", UI.warningToast, "Only numbers are allowed!");
        updateWheelVisual(UI.wheel, IDENTIFIERS.CONSTANTS.allColors, IDENTIFIERS.VARIABLES.sectorCount, IDENTIFIERS.VARIABLES.maxSectorCount, MIN_SECTOR_COUNT);
        return;
    }

    let value = Number(raw);

    if (value > IDENTIFIERS.VARIABLES.maxSectorCount) {
        UI.amount.value = IDENTIFIERS.VARIABLES.maxSectorCount;
        IDENTIFIERS.VARIABLES.sectorCount = IDENTIFIERS.VARIABLES.maxSectorCount;
        showToast("warn", UI.warningToast, `Max ${IDENTIFIERS.VARIABLES.maxSectorCount} sectors!`);
        updateWheelVisual(UI.wheel, IDENTIFIERS.CONSTANTS.allColors, IDENTIFIERS.VARIABLES.sectorCount, IDENTIFIERS.VARIABLES.maxSectorCount, MIN_SECTOR_COUNT);
        return;
    }

    IDENTIFIERS.VARIABLES.sectorCount = Number(UI.amount.value);
    updateWheelVisual(UI.wheel, IDENTIFIERS.CONSTANTS.allColors, IDENTIFIERS.VARIABLES.sectorCount, IDENTIFIERS.VARIABLES.maxSectorCount, MIN_SECTOR_COUNT);
});

UI.add.addEventListener("click", () => {
    if (IDENTIFIERS.VARIABLES.sectorCount >= IDENTIFIERS.VARIABLES.maxSectorCount) return;
    IDENTIFIERS.VARIABLES.sectorCount += 1;
    UI.amount.value = IDENTIFIERS.VARIABLES.sectorCount;
    updateWheelVisual(UI.wheel, IDENTIFIERS.CONSTANTS.allColors, IDENTIFIERS.VARIABLES.sectorCount, IDENTIFIERS.VARIABLES.maxSectorCount, MIN_SECTOR_COUNT);
});

UI.maxAdd.addEventListener("click", () => {
    IDENTIFIERS.VARIABLES.sectorCount = IDENTIFIERS.VARIABLES.maxSectorCount;
    UI.amount.value = IDENTIFIERS.VARIABLES.sectorCount;
    updateWheelVisual(UI.wheel, IDENTIFIERS.CONSTANTS.allColors, IDENTIFIERS.VARIABLES.sectorCount, IDENTIFIERS.VARIABLES.maxSectorCount, MIN_SECTOR_COUNT);
});

UI.subtract.addEventListener("click", () => {
    if (IDENTIFIERS.VARIABLES.sectorCount <= MIN_SECTOR_COUNT) return;
    IDENTIFIERS.VARIABLES.sectorCount -= 1;
    UI.amount.value = IDENTIFIERS.VARIABLES.sectorCount;
    updateWheelVisual(UI.wheel, IDENTIFIERS.CONSTANTS.allColors, IDENTIFIERS.VARIABLES.sectorCount, IDENTIFIERS.VARIABLES.maxSectorCount, MIN_SECTOR_COUNT);
});

UI.minSubtract.addEventListener("click", () => {
    IDENTIFIERS.VARIABLES.sectorCount = MIN_SECTOR_COUNT;
    UI.amount.value = IDENTIFIERS.VARIABLES.sectorCount;
    updateWheelVisual(UI.wheel, IDENTIFIERS.CONSTANTS.allColors, IDENTIFIERS.VARIABLES.sectorCount, IDENTIFIERS.VARIABLES.maxSectorCount, MIN_SECTOR_COUNT);
});

UI.toggle.addEventListener("change", () => {
    if (UI.toggle.checked) {
        document.body.style.background = "rgb(44, 44, 44)";
    } else {
        document.body.style.background = IDENTIFIERS.VARIABLES.lastColor;
    }
});

UI.refreshLog.addEventListener("click", () => {
    IDENTIFIERS.VARIABLES.refreshRotation += 360;
    UI.refreshLog.style.transform = `rotate(${IDENTIFIERS.VARIABLES.refreshRotation}deg)`;
    for (let logItem of IDENTIFIERS.VARIABLES.spins) {
        logItem.style.opacity = 0;
    }
    setTimeout(() => {
        UI.logInner.innerHTML = "";
        IDENTIFIERS.VARIABLES.spins.length = 0;
    }, 500);
});

UI.advBtn.addEventListener("click", (event) => {
    event.stopPropagation();

    if (!IDENTIFIERS.VARIABLES.advancedMenuOpen) {
        UI.advMenu.style.display = "block";
        setTimeout(() => {
            UI.advMenu.style.opacity = "1";
        }, 0);
        IDENTIFIERS.VARIABLES.advancedMenuOpen = true;
    }
    else {
        UI.advMenu.style.opacity = "0";
        setTimeout(() => {
            UI.advMenu.style.display = "none";
        }, 300);
        IDENTIFIERS.VARIABLES.advancedMenuOpen = false;
    }
});

document.addEventListener("click", (event) => {
    if (IDENTIFIERS.VARIABLES.advancedMenuOpen && !UI.advMenu.contains(event.target) && event.target !== UI.advBtn && !UI.advBtn.contains(event.target)) {
        IDENTIFIERS.VARIABLES.advancedMenuOpen = false;
        UI.advMenu.style.opacity = "0";
        setTimeout(() => {
            UI.advMenu.style.display = "none";
        }, 300);
        IDENTIFIERS.VARIABLES.advancedMenuOpen = false;
    }
});

UI.maxInput.addEventListener("input", () => {
    let value = Number(UI.maxInput.value);

    if (isNaN(value)) {
        showToast("warn", UI.warningToast, "Only numbers!");
        return;
    }
    if (value > MAX_ABSOLUTE_SECTOR_COUNT) {
        value = MAX_ABSOLUTE_SECTOR_COUNT;
        UI.maxInput.value = MAX_ABSOLUTE_SECTOR_COUNT;
        showToast("warn", UI.warningToast, `Max Sector Count is limited to ${MAX_ABSOLUTE_SECTOR_COUNT}!`);
    }

    IDENTIFIERS.VARIABLES.maxSectorCount = value;
    IDENTIFIERS.VARIABLES.sectorCount = IDENTIFIERS.VARIABLES.maxSectorCount;
    UI.amount.value = IDENTIFIERS.VARIABLES.sectorCount

    updateWheelVisual(UI.wheel, IDENTIFIERS.CONSTANTS.allColors, IDENTIFIERS.VARIABLES.sectorCount, IDENTIFIERS.VARIABLES.maxSectorCount, MIN_SECTOR_COUNT);
});

UI.speedInput.addEventListener("input", () => {
    if (UI.speedInput.value > MAX_SPEED) {
        UI.speedInput.value = MAX_SPEED;
        showToast("warn", UI.warningToast, `Max speed is ${MAX_SPEED}`);
    }
    if (UI.speedInput.value < MIN_SPEED) {
        UI.speedInput.value = MIN_SPEED;
        showToast("warn", UI.warningToast, `Min speed is ${MIN_SPEED}`);
    }

    IDENTIFIERS.VARIABLES.wheelSpeed = velocityToMs(UI.speedInput.value);
});

function spinWheel() {
    if (IDENTIFIERS.VARIABLES.sectorCount < MIN_SECTOR_COUNT || IDENTIFIERS.VARIABLES.sectorCount > IDENTIFIERS.VARIABLES.maxSectorCount) {
        IDENTIFIERS.VARIABLES.sectorCount = IDENTIFIERS.VARIABLES.maxSectorCount;
    }

    UI.wheel.style.transition = `transform ${IDENTIFIERS.VARIABLES.wheelSpeed}ms ease-out`;
    const selectedColor = spinCalc(UI.wheel, IDENTIFIERS.CONSTANTS.allColors, IDENTIFIERS.VARIABLES.sectorCount);
    
    setTimeout(() => {
        if (!UI.toggle.checked) {
            document.body.style.background = selectedColor;
        }
        IDENTIFIERS.VARIABLES.lastColor = selectedColor;
        saveSpinInLog(selectedColor, IDENTIFIERS.VARIABLES.spins, UI.logInner);
    }, IDENTIFIERS.VARIABLES.wheelSpeed);
}