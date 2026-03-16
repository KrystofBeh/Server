import express from "express"
import cors from "cors";

const app = express();
app.use(express.json());
app.use(cors());

let kosik = [
    {
        id: 1,
        nazev: "kocka",
        cena: "1",
        img: "https://www.purina.cz/sites/default/files/2024-01/chartreux%20header%20%281%29_0.jpg"
    }
];

let polozky = [
    {
        id: 1,
        nazev: "kocka",
        cena: "1",
        img: "https://www.purina.cz/sites/default/files/2024-01/chartreux%20header%20%281%29_0.jpg"
    },
    {
        id: 2,
        nazev: "Pravé letadlo",
        cena: "1000",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdp-LKRagBnb8-2VAWYqQmTLh0vU5KjtSkFQ&s"
    }
];

app.get("/api/kosik", (request, response) => {
    response.json(kosik);
});

app.get("/api/polozky", (request, response) => {
    response.json(polozky);
});

app.post("/api/add", (request, response) => {
   let id = request.body.id;
    let produkt = polozky.find(p => p.id === id);
    let polozka = { ...produkt };

    let noveId = 0;
    for (let i of kosik) {
        if (i.id >= noveId) {
            noveId = i.id;
        }
    }
    noveId += 1;
    polozka.id = noveId;

    kosik.push(polozka);
});

app.post("/api/delete", (request, response) => {
    let id = request.body.id;
    kosik = kosik.filter(p => p.id !== id);
});


app.listen("4000")