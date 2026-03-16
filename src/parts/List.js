import Item from "./Item"
import {useEffect, useState} from "react";

function List ({Add}) {

    const [list, setItems] = useState([]);
    useEffect(() => {
        fetch("http://localhost:4000/api/polozky")
            .then(res => res.json())
            .then(data => setItems(data));
    }, []);

    return (
        <div className="p-3">
            {list.map((polozka) => (
                <Item
                    key={polozka.id}
                    Name={polozka.nazev}
                    Cena={polozka.cena}
                    Id={polozka.id}
                    Img={polozka.img}
                    Add={Add}
                />
            ))}
        </div>
    )
}

export default List;
