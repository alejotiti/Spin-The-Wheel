export function saveSpinInLog(colorCode, logArray, logElem) {
    const logItem = document.createElement("div");
    logItem.className = "spin";
    logItem.innerHTML = `
        <div class="bullet-color" style="background: ${colorCode}"></div>
        <h4 class="color-code">${colorCode}</h4>
    `

    logArray.push(logItem);
    logElem.append(logItem);
    logItem.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "start",
    });
}