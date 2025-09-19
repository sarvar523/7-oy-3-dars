let input = document.querySelector("input");
let button = document.querySelector("button");
let ol = document.querySelector("ol");

button.addEventListener("click", function() {
    let inputValue = input.value.trim(); // saqlab qo'yamiz
    if (!inputValue) return;

    fetch(`https://api.nationalize.io/?name=${inputValue}`)
        .then(response => {
            if (!response.ok) {
                throw new Error("API error: " + response.status);
            }
            return response.json();
        })
        .then(data => {
            ol.innerHTML = "";
            if (data.country && data.country.length > 0) {
                data.country.forEach(country => {
                    let li = document.createElement("li");
                    li.textContent = `${inputValue}, ${country.country_id}, ${country.probability}`;
                    ol.appendChild(li);
                });
            } else {
                let li = document.createElement("li");
                li.textContent = "Hech qanday ma'lumot topilmadi";
                ol.appendChild(li);
            }
        })
        .catch(err => {
            ol.innerHTML = `<li>Xatolik: ${err.message}</li>`;
        });

    input.value = "";
});
