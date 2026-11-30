"use strict";

const currentYearElements = document.querySelectorAll("[data-current-year]");
const currentYear = new Date().getFullYear().toString();

currentYearElements.forEach((element) => {
    element.textContent = currentYear;
});
