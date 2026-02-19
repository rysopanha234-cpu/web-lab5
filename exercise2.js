const BASE = "https://corsproxy.io/?https://cambo-gazetteer.manethpak.dev/api/v1";

const province = document.getElementById("province");
const district = document.getElementById("district");
const commune = document.getElementById("commune");
const village = document.getElementById("village");

async function requestData(endpoint) {
    const res = await fetch(BASE + endpoint);
    const json = await res.json();
    return json.data;
}

function resetSelect(element, placeholder, disable = true) {
    element.innerHTML = `<option disabled selected>${placeholder}</option>`;
    element.disabled = disable;
}

function loadOptions(element, items, placeholder) {
    resetSelect(element, placeholder, false);

    items.forEach(item => {
        const option = document.createElement("option");
        option.value = item.code;
        option.textContent = item.name_en;
        element.appendChild(option);
    });
}

document.addEventListener("DOMContentLoaded", async () => {
    const provinces = await requestData("/provinces");
    loadOptions(province, provinces, "Select Province");
});

province.addEventListener("change", async () => {

    resetSelect(district, "Select District");
    resetSelect(commune, "Select Commune");
    resetSelect(village, "Select Village");

    const districts = await requestData(`/districts?province=${province.value}`);
    loadOptions(district, districts, "Select District");
});

district.addEventListener("change", async () => {

    resetSelect(commune, "Select Commune");
    resetSelect(village, "Select Village");

    const communes = await requestData(`/communes?district=${district.value}`);
    loadOptions(commune, communes, "Select Commune");
});

commune.addEventListener("change", async () => {

    resetSelect(village, "Select Village");

    const villages = await requestData(`/villages?commune=${commune.value}`);
    loadOptions(village, villages, "Select Village");
});
