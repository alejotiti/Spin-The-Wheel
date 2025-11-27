import { showToast } from "./toast.js";

export function copyColor(colorCode, copyToast, warnToast) {
    navigator.clipboard.writeText(colorCode)
    .then(() => {
        showToast("copy", copyToast, "Color copied succesfuly!");
    })
    .catch(() => {
        showToast("warn", warnToast, "Error while copying!");
    });
}