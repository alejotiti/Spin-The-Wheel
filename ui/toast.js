import { qs } from "../ui/dom.js";

export function showToast(toastType, toastElem, message) {
    toastElem.style.opacity = 1;
    toastElem.style.transform = "translateY(-55px)";

    if (toastType === "warn") {
        qs("h4", toastElem).textContent = message;
    }

    setTimeout(() => {
        toastElem.style.opacity = 0;
        toastElem.style.transform = "translateY(55px)";
    }, 2000);
}