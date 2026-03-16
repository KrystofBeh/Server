import {useEffect, useState} from "react";

function KosikItem ({Name, Cena, Img, Id}) {

    function remove(){
        fetch("http://localhost:4000/api/delete", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ id: Id }),
        }).then(window.location.reload())
    }

    return (
        <div className="border border-primary p-3 mb-1 mt-2 d-flex align-items-center justify-content-between" style={{ width: "35%" }}>
            <div>
                <h3>{Name}</h3>
                <p>{Cena} Kč</p>
            </div>
            <img src={Img} width={"auto"} height={"100px"}></img>
            <button className="btn btn-danger" onClick={() => remove()}>DELETE</button>
        </div>
    )
}

export default KosikItem;
