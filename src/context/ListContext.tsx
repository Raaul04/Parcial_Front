'use client'

import { Cocktail } from "@/app/types"
import { createContext, ReactNode, useContext, useEffect, useState } from "react"


// Definimos qué datos y funciones va a compartir este contexto con toda la app.
type ListContextType={
    lista:Cocktail[]
    favoritos:Cocktail[]
    addLista:(item:Cocktail)=>void
    removeLista:(idDrink:string)=>void
    addFavorito:(item:Cocktail)=>void
    removeFavorito:(idDrink:string)=>void
}

const ListContext= createContext<ListContextType|null>(null)

// Este provider envuelve la app y guarda aquí toda la lógica compartida.
export const ListProvider=({children}:{children:ReactNode})=>{

    // Estado para la lista de cocktails que el usuario agrega.
    const [lista,setLista]=useState<Cocktail[]>([])
    // Estado para la colección de favoritos.
    const [favoritos,setFavoritos]=useState<Cocktail[]>([])

    useEffect(()=>{
        // Cuando la app arranca, leemos lo que ya estaba guardado en localStorage.
        // localStorage solo guarda texto, por eso convertimos el texto JSON otra vez a objetos.
        const stored = localStorage.getItem('listilla');
        if(!stored) return;

        try {
            const parsed = JSON.parse(stored) as Cocktail[];
            if (Array.isArray(parsed)) {
                // Si lo leído sí es un arreglo válido, lo cargamos en el estado.
                setLista(parsed);
            }
        } catch {
            // Si el dato está corrupto o tiene otro formato, lo borramos para evitar errores.
            localStorage.removeItem('listilla');
        }
    },[]);

    useEffect(()=>{
        // Hacemos lo mismo con favoritos, pero usando otra clave distinta.
        const stored = localStorage.getItem('favoritos');
        if(!stored) return;

        try {
            const parsed = JSON.parse(stored) as Cocktail[];
            if (Array.isArray(parsed)) {
                // Si el arreglo existe, lo ponemos en el estado de favoritos.
                setFavoritos(parsed);
            }
        } catch {
            localStorage.removeItem('favoritos');
        }
    },[]);

    useEffect(()=>{
        // Cada vez que cambia la lista, la guardamos otra vez en localStorage.
        // JSON.stringify convierte el arreglo de objetos en texto.
        localStorage.setItem('listilla', JSON.stringify(lista));
    }, [lista]);

    useEffect(()=>{
        // Igual aquí: si cambian los favoritos, guardamos el nuevo valor.
        localStorage.setItem('favoritos', JSON.stringify(favoritos));
    }, [favoritos]);

    // Agrega un cocktail a la lista, pero evita duplicados por idDrink.
    const addLista=(item:Cocktail)=>{
        setLista((actual)=>{
            if (actual.some((cocktail) => cocktail.idDrink === item.idDrink)) {
                return actual
            }
            return [...actual, item]
        })
    }

    // Elimina un cocktail de la lista usando su id.
    const removeLista=(idDrink:string)=>{
        setLista((actual)=>actual.filter((cocktail)=>cocktail.idDrink !== idDrink))
    }

    // Agrega un cocktail a favoritos, también evitando duplicados.
    const addFavorito=(item:Cocktail)=>{
        setFavoritos((actual)=>{
            if (actual.some((cocktail) => cocktail.idDrink === item.idDrink)) {
                return actual
            }
            return [...actual, item]
        })
    }

    // Quita un cocktail de favoritos por id.
    const removeFavorito=(idDrink:string)=>{
        setFavoritos((actual)=>actual.filter((cocktail)=>cocktail.idDrink !== idDrink))
    }

    // Compartimos el estado y las funciones con cualquier componente hijo.
    return(
        <ListContext.Provider value={{
            lista,
            favoritos,
            addLista,
            removeLista,
            addFavorito,
            removeFavorito,
        }}>
            {children}
        </ListContext.Provider>
    )
}


// Hook personalizado para usar el contexto sin repetir useContext en cada archivo.
export const uselista=()=>{
    const context=useContext(ListContext)
    if(!context){
        // Si alguien usa el hook fuera del provider, mostramos un error claro.
        throw new Error("tsx out of list context")
    }

    return context
}
