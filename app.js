const API =
"http://127.0.0.1:8000";

const map = L.map("map")
.setView([-22.12,-51.39],13);

L.tileLayer(
"https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
{
    attribution:"OpenStreetMap"
}
).addTo(map);


async function carregarProblemas(){

    const response =
    await fetch(
        `${API}/api/problems/`
    );

    const data =
    await response.json();

    data.forEach(item=>{

        L.marker([
            item.latitude,
            item.longitude
        ])
        .addTo(map)
        .bindPopup(`
            <b>${item.category}</b>
            <br>
            ${item.description}
        `);

    });

}

carregarProblemas();

async function salvarProblema(){

    const category =
    document.getElementById("category").value;

    const description =
    document.getElementById("description").value;

    const latitude =
    parseFloat(
        document.getElementById("latitude").value
    );

    const longitude =
    parseFloat(
        document.getElementById("longitude").value
    );

    await fetch(
        `${API}/api/problems/`,
        {
            method:"POST",

            headers:{
                "Content-Type":
                "application/json"
            },

            body:JSON.stringify({
                category,
                description,
                latitude,
                longitude
            })
        }
    );

    location.reload();

}

// Clique no mapa
map.on("click", function (e) {

    const lat = e.latlng.lat;
    const lng = e.latlng.lng;

    document.getElementById("latitude").value =
        lat.toFixed(6);

    document.getElementById("longitude").value =
        lng.toFixed(6);

});

let marker;

map.on("click", function (e) {

    const lat = e.latlng.lat;
    const lng = e.latlng.lng;

    document.getElementById("latitude").value =
        lat.toFixed(6);

    document.getElementById("longitude").value =
        lng.toFixed(6);

    if (marker) {
        map.removeLayer(marker);
    }

    marker = L.marker([lat, lng])
        .addTo(map)
        .bindPopup("Local da ocorrência")
        .openPopup();

});

