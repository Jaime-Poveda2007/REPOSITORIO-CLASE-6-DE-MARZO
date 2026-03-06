import { useState } from "react";

function Lista(){
    const[nombres,setNombres] = useState(["Ana","Luis","Carlos","Daniel","Gabriel"]);

    return (
        <div>
            <h3>Lista de Nombres</h3>
            <ul>
                {nombres.map((nombres,index) => 
                (<li key={index}>{nombres}</li>
                ))}
            </ul>
            <button onClick={()=> setNombres(nombres.slice(0,-1 ))}>Eliminar ultimo </button>     
        </div>
    )
}

export default Lista;