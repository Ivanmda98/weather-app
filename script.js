// const weatherDescriptions = {
//     0: { label: "Sunny", icon: "fa-solid fa-sun" },
//     1: { label: "Mainly Sunny", icon: "🌤️" },
//     2: { label: "Parcialmente nublado", icon: "⛅" },
//     3: { label: "Nublado", icon: "fa-solid fa-cloud" },
//     45: { label: "Foggy", icon: "🌫️" },
//     48: { label: "Rime Fog", icon: "🌫️" },
//     51: { label: "Light Drizzle", icon: "🌦️" },
//     53: {label: "Drizzle", icon: ""},
//     55: {label: "Drizzle", icon: ""},
//     56: {label: "Light Freezing Drizzle", icon: ""},
//     56: {label: "Freezing Drizzle", icon: ""},
//     61: { label: "Light Rain", icon: "🌧️" },
//     63: { label: "Rain", icon: "🌧️" },
//     65: { label: "Heavy Rain", icon: "🌧️" },
//     66: { label: "Light Freezing Rain", icon: "🌧️" },
//     67: { label: "Freezing Rain", icon: "🌧️" },
//     71: { label: "Light Snow", icon: "🌧️" },
//     Light Snow
    
//     95: { label: "Heavy Drizzle", icon: "⚡" }
//   // Puedes agregar más códigos según necesites
// };

let url = "";
let countryToSearch = "";

const getCountrySuccessResponse = (data = []) => {
    const { results = [] } = data;
    if(results.length > 0 ){
        results.forEach((city) => {
            const li = document.createElement("li");
            const cardWrapper = document.createElement("div");
            cardWrapper.classList.add("card-wrapper");

            const cardCountry = document.createElement("div");
            cardCountry.classList.add("card");
            cardCountry.classList.add("card-country");

            const flagCountryContainer = document.createElement("div");
            flagCountryContainer.classList.add("flag-country-container");

            const flag = document.createElement("div");
            flag.classList.add("flag");

            const imgFlag = document.createElement("img");
            imgFlag.src = `src/flags/1x1/${city.country_code}.svg`
            imgFlag.alt = "flag-image";
            
            flag.appendChild(imgFlag);
            flagCountryContainer.appendChild(flag);
            

            const countryData = document.createElement("div");
            countryData.classList.add("data");

            const countryNameContainer = document.createElement("div");
            countryNameContainer.classList.add("name");

            const countryIcon = document.createElement("i");
            countryIcon.classList.add("fa-solid");
            countryIcon.classList.add("fa-location-dot");
            
            const countryName = document.createElement("h2");
            countryName.textContent = city.name;


            const {country, admin1, admin2} = city;

            const arrayInfo = [country, admin1, admin2];

            const countryInfo = document.createElement("ul");
            
            arrayInfo.forEach((infoItem) => {
                if(infoItem) {
                    const count = document.createElement("li");
                    count.textContent = infoItem;
                    countryInfo.appendChild(count);
                }
            });

            countryNameContainer.appendChild(countryIcon);
            countryNameContainer.appendChild(countryName);
            countryData.appendChild(countryNameContainer);
            countryData.appendChild(countryInfo);
            flagCountryContainer.appendChild(countryData);


            cardCountry.appendChild(flagCountryContainer);
            cardWrapper.appendChild(cardCountry);
            
            const cardCountryExtraData = document.createElement("div");
            cardCountryExtraData.classList.add("card");
            cardCountryExtraData.classList.add("extra-data-country");

            const extraDataLongitude = document.createElement("div");
            extraDataLongitude.classList.add("extra-data");
            const iconLongitude = document.createElement("i");
            iconLongitude.classList.add("fa-solid");
            iconLongitude.classList.add("fa-globe");
            const dataLongitude = document.createElement("p");
            dataLongitude.textContent = `Longitude: ${city.longitude}`;

            extraDataLongitude.appendChild(iconLongitude);
            extraDataLongitude.appendChild(dataLongitude);

            const extraDataLatitude = document.createElement("div");
            extraDataLatitude.classList.add("extra-data");
            const iconLatitude = document.createElement("i");
            iconLatitude.classList.add("fa-solid");
            iconLatitude.classList.add("fa-location-arrow");
            const dataLatitude = document.createElement("p");
            dataLatitude.textContent = `Latitude: ${city.latitude}`;

            extraDataLatitude.appendChild(iconLatitude);
            extraDataLatitude.appendChild(dataLatitude);

            const extraDataTimeZone = document.createElement("div");
            extraDataTimeZone.classList.add("extra-data");
            const iconTimeZone = document.createElement("i");
            iconTimeZone.classList.add("fa-solid");
            iconTimeZone.classList.add("fa-map");
            const dataTimeZone = document.createElement("p");
            dataTimeZone.textContent = `Timezone: ${city.timezone}`;

            extraDataTimeZone.appendChild(iconTimeZone);
            extraDataTimeZone.appendChild(dataTimeZone);

            cardCountryExtraData.appendChild(extraDataLongitude);
            cardCountryExtraData.appendChild(extraDataLatitude);
            cardCountryExtraData.appendChild(extraDataTimeZone);

            cardWrapper.appendChild(cardCountryExtraData);

            li.appendChild(cardWrapper);
            resultsContainer.appendChild(li);

        })
    }else {
        const errorContainer = document.createElement("li");
        errorContainer.classList.add("error-container");
        errorContainer.classList.add("country-not-found-container")
        const errorIcon = document.createElement("i");
        errorIcon.classList.add("fa-solid");
        errorIcon.classList.add("fa-face-sad-cry"); const messageError = document.createElement("h2");
        messageError.textContent = "City Not Found!";
        errorContainer.appendChild(errorIcon);
        errorContainer.appendChild(messageError);

        resultsContainer.classList.add("on-error");

        resultsContainer.appendChild(errorContainer);
    }
    inputSearch.value = "";
}

const getCountryErrorResponse = () => {
    inputSearch.value = "";
    const errorContainer = document.createElement("li");
    errorContainer.classList.add("error-container");
    const errorIcon = document.createElement("i");
    errorIcon.classList.add("fa-solid");
    errorIcon.classList.add("fa-circle-xmark");
    const messageError = document.createElement("h2");
    messageError.textContent = "Something was wrong!";
    errorContainer.appendChild(errorIcon);
    errorContainer.appendChild(messageError);

    resultsContainer.classList.add("on-error");

    resultsContainer.appendChild(errorContainer);

}

const getCountry = async () => {
    if(countryToSearch.trim() === "") {
        if(document.querySelector(".input-message-container")) return;
        const inputWrapper = document.querySelector(".input-wrapper");
        const inputMessageContainer = document.createElement("div");
        inputMessageContainer.classList.add("input-message-container")
        const inputMessage = document.createElement("span");
        const iconMessage = document.createElement("i");
        iconMessage.classList.add("fa-solid");
        iconMessage.classList.add("fa-circle-exclamation");
        inputMessage.textContent = "First type a city";
        inputMessageContainer.appendChild(iconMessage);
        inputMessageContainer.appendChild(inputMessage);
        inputWrapper.appendChild(inputMessageContainer);
        return;
    } else {
        url = `https://geocoding-api.open-meteo.com/v1/search?name=${countryToSearch}&count=10&language=en&format=json`;
        try {
            const response = await fetch(url);
            const data = await response.json();
            getCountrySuccessResponse(data);
        } catch (error) {
            getCountryErrorResponse();
        }
        
    }
}

const inputSearch = document.querySelector("#inputSearch");
const buttonSearch = document.querySelector("#buttonSearch");
const resultsContainer = document.querySelector(".results");

inputSearch.addEventListener("input", (e) => {
    const inputMessage = document.querySelector(".input-message-container");
    if(inputMessage) {
        inputMessage.remove();
    }
    countryToSearch = e.target.value;
});

buttonSearch.addEventListener("click", async (e) => {
    e.preventDefault();
    resultsContainer.innerHTML = "";
    getCountry();
})

