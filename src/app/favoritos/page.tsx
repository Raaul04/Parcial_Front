
"use client";

import Link from "next/link";
import { uselista } from "@/context/ListContext";
import "./favoritos.css";

export const Favoritos = () => {
    const { favoritos, removeFavorito } = uselista();

    return (
        <div className="favoritosContainer">
            <h1 className="favoritosTitulo">Favoritos</h1>

            {/* Si no hay elementos, mostramos un estado vacío con acceso rápido a buscar. */}
            {favoritos.length === 0 && (
                <div className="favoritosVacio">
                    <p>No hay cocktails guardados todavía.</p>
                    <Link href="/" className="favoritosLink">Ir a buscar cocktails</Link>
                </div>
            )}

            {/* Renderizamos todos los favoritos guardados en el contexto/localStorage. */}
            {favoritos.map((cocktail) => (
                <div className="favoritoItem" key={cocktail.idDrink}>
                    <img
                        src={cocktail.strDrinkThumb}
                        alt={cocktail.strDrink}
                        className="favoritoImagen"
                    />

                    <div className="favoritoInfo">
                        <p className="favoritoNombre">{cocktail.strDrink}</p>
                        <p className="favoritoMeta">{cocktail.strCategory}</p>
                    </div>

                    <div className="favoritoAcciones">
                        <Link href={`/cocktail/${cocktail.idDrink}`} className="favoritosBtn">
                            Ver detalle
                        </Link>
                        <button
                            type="button"
                            className="favoritosBtn quitar"
                            onClick={() => removeFavorito(cocktail.idDrink)}
                        >
                            Quitar
                        </button>
                    </div>
                </div>
            ))}
        </div>
    )
}

export default Favoritos