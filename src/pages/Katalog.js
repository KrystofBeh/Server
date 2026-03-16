import List from "../parts/List"

function Katalog ({Add}) {
    return (
        <div className="d-flex flex-column align-items-center">
            <h1 className="my-4">Katalog</h1>
            <List Add={Add}/>
        </div>
    )
}

export default Katalog;
