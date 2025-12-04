import flatpickr from "flatpickr";
import "flatpickr/dist/flatpickr.min.css";

import iziToast from "izitoast";
import "izitoast/dist/css/iziToast.min.css";

const datetimePicker = document.querySelector("#datetime-picker");
const buttonStart = document.querySelector("[data-start]");
const timeView = {
    days: document.querySelector("[data-days]"),
    hours: document.querySelector("[data-hours]"),
    minutes: document.querySelector("[data-minutes]"),
    seconds: document.querySelector("[data-seconds]"),
};
let intervalId = null;

buttonStart.disabled = true;

const options = {
    enableTime: true,
    time_24hr: true,
    defaultDate: new Date(),
    minuteIncrement: 1,
    onClose(selectedDates) {
        const datetimeNow = Date.now();
        const datetimeUser = selectedDates[0].getTime();

        if (datetimeUser < datetimeNow) {
            buttonStart.disabled = true;
            iziToast.error({
                title: "Error",
                message: "Please choose a date in the future",
                position: "topRight",
                });
        }
        else {
            buttonStart.disabled = false;
        }
  },
};

const flatPickr = flatpickr(datetimePicker, options);

buttonStart.addEventListener("click", () => {
    buttonStart.disabled = true;
    datetimePicker.disabled = true;
    let timer = flatPickr.selectedDates[0].getTime(); 

    intervalId = setInterval(() => {
        const diffTime = timer - Date.now();

        if (diffTime <= 0) {
            clearInterval(intervalId);
            updateTimer({ days: 0, hours: 0, minutes: 0, seconds: 0 });
            datetimePicker.disabled = false;
            return;
        }

        updateTimer(convertMs(diffTime));

        }, 1000)
})

function convertMs(ms) {
    const second = 1000;
    const minute = second * 60;
    const hour = minute * 60;
    const day = hour * 24;

    const days = Math.floor(ms / day);
    const hours = Math.floor((ms % day) / hour);
    const minutes = Math.floor(((ms % day) % hour) / minute);
    const seconds = Math.floor((((ms % day) % hour) % minute) / second);

    return { days, hours, minutes, seconds };
}

function updateTimer({ days, hours, minutes, seconds }) {
    timeView.days.textContent = String(days).padStart(2, "0");
    timeView.hours.textContent = String(hours).padStart(2, "0");
    timeView.minutes.textContent = String(minutes).padStart(2, "0");
    timeView.seconds.textContent = String(seconds).padStart(2, "0");
}

