const recipe = document.querySelector("#recipe");
const canvas = document.querySelector("#canvas");
const steps = recipe.querySelectorAll("input");
const done = document.querySelector("#done");

function updateMess() {
    steps.forEach(step => {
        canvas.classList.toggle(step.dataset.effect, step.checked);
    });
    done.hidden = !Array.from(steps).every(step => step.checked);
}

recipe.addEventListener("change", updateMess);
recipe.addEventListener("reset", () => setTimeout(updateMess, 0));
updateMess();
