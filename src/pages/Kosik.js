import CartItem from "../parts/KosikItem.js"
import {useEffect, useState} from "react";

function Kosik () {

    const [list, setItems] = useState([]);
    useEffect(() => {
        fetch("http://localhost:4000/api/kosik")
            .then(res => res.json())
            .then(data => setItems(data));
    }, []);

    return (
        <div className="d-flex flex-column align-items-center">
            <h1 className="my-4">Košík</h1>
            {list.map((polozka) => (
                <CartItem
                    key={polozka.id}
                    Name={polozka.nazev}
                    Cena={polozka.cena}
                    Id={polozka.id}
                    Img={polozka.img}
                />
            ))}
        </div>
    )
}

export default Kosik;
