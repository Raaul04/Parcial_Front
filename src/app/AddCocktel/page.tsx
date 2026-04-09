'use client'

import { uselista } from "@/context/ListContext"
import { useRouter } from "next/navigation"
import "./pageLista.css"
const AddTolList = () => {


    const router=useRouter()    
    const { lista, removeLista } = uselista()


    return (
        <div>
            <h1 className="tituloLista">Mi Lista</h1>
            {lista.length === 0 && <p>No hay cocktails añadidos.</p>}
            {lista.map((cocktail)=>(
                <div className="idLista" key={cocktail.idDrink}>
                    <img src={cocktail.strDrinkThumb} alt={cocktail.strDrink} className="imagenLista"></img>
                    <p className="bebidalista">{cocktail.strDrink}</p>
                    <button className="botonEliminar" onClick={() => removeLista(cocktail.idDrink)}>
                        Eliminar
                    </button>
                </div>
            ))}

            <button  className="botonVolver" onClick={()=>router.push("/")}>Volver</button>


        </div>
    )

}

export default AddTolList