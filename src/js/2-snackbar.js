import iziToast from "izitoast";
import "izitoast/dist/css/iziToast.min.css";

const form = document.querySelector(".form");

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const tempForm = new FormData(form);
    const state = tempForm.get("state");
    const delay = Number(tempForm.get("delay"));

    if (delay < 0) {
        iziToast.error({
                message: "Delay cannot be less than 0!",
                position: "topRight",
                });
        return;
    }

    createPromise(state, delay);
});

function createPromise(state, delay) {
    const promise = new Promise((resolve, reject) => {
        setTimeout(() => {
            if (state === "fulfilled") {
                resolve(`Fulfilled promise in ${delay}ms`);
            } else {
                reject(`Rejected promise in ${delay}ms`);
            }
        }, delay);
    });

    promise
        .then(value => {
             iziToast.success({
                message: value,
                position: "topRight",
                });
        })
        .catch(error => {
            iziToast.error({
                message: error,
                position: "topRight",
                });
    });
}