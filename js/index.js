const screen = document.getElementById("screen")
const buttons = document.querySelectorAll(".button")

buttons.forEach((button) => {
    button.addEventListener("click", () => {
        const value = button.value;

        if (value === "C") {
            screen.value = "";
        }
        else if (value === "=") {
            try {
                screen.value = Function(`return ${screen.value}`)();
            } catch {
                screen.value = "Error";
            }
        }
        
        else if (value === "x²") {
            let num = Number(screen.value);
            screen.value = num ** 2;
        }
        else if (value === "x³") {
            let num = Number(screen.value);
            screen.value = num ** 3;
        }
        else {
            screen.value += value;
        }
    });
});