import { qs, qsa } from "./dom.js";
import { DEFAULT_MAX_SECTOR_COUNT, DEFAULT_SECTOR_COUNT, DEFAULT_SPEED_MS } from "../constants/default.js";

export const UI = {
    wheel: qs(".inner"),
    add: qs(".add"),
    subtract: qs(".subtract"),
    maxAdd: qs(".max-add"),
    minSubtract: qs(".min-subtract"),
    amount: qs(".amount"),
    logInner: qs(".log-inner"),
    copyNotification: qs(".copy-notification"),
    warningToast: qs(".warning-toast"),
    refreshLog: qs(".log-header svg"),
    advBtn: qs(".adv-btn"),
    advMenu: qs(".adv-menu"),
    maxInput: qs(".max-input"),
    speedInput: qs(".speed-input"),
    toggle: qs(".toggle-input"),
    settingInputs: qsa(".setting-input"),
};

export const IDENTIFIERS = {
    CONSTANTS: {
        allColors: [
            "rgb(255, 72, 72)",
            "rgb(52, 216, 79)",
            "rgb(72, 72, 255)",
            "rgb(255, 231, 17)",
            "rgb(58, 193, 255)",
            "rgb(218, 36, 255)",
            "rgb(170, 170, 170)",
            "rgb(100, 100, 100)",
        ],
    },

    VARIABLES: {
        spins: [],
        maxSectorCount: DEFAULT_MAX_SECTOR_COUNT,
        sectorCount: DEFAULT_SECTOR_COUNT,
        refreshRotation: 0,
        lastColor: null,
        advancedMenuOpen: false,
        wheelSpeed: DEFAULT_SPEED_MS,
    }
}