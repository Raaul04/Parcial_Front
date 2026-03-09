'use client'

import { getCocktailRandom } from "@/app/lib/api/cocktail";
import { useRouter } from "next/navigation";
import { useState } from "react";


const Home=() => {

  const router=useRouter()

  const [search, setSearch] = useState<string>("");
  const [error, setError] = useState<string | null>(null);


  const handleGoCocktails = () => {
    const BuscadorLimpio = search.trim();

    if (!BuscadorLimpio) {
      setError('Escribe el nombre de un cocktail para buscar.');
      return;
    }

    setError(null);
    router.push(`/cocktail?name=${encodeURIComponent(BuscadorLimpio)}`);
  };


  const handleRandom = async () => {
    setError(null);

    try {
      const randomCocktail = await getCocktailRandom();

      if (!randomCocktail) {
        setError('No se pudo obtener un cocktail aleatorio.');
        return;
      }

      router.push(`/cocktail/${randomCocktail.idDrink}`);
    } catch {
      setError('Error al obtener un cocktail aleatorio.');
    }
  };


  return (
    <div className="container">
      <div className="card">

        <h1 className="titulo">Cocktails</h1>

        <div className="Buscador">
          <input
            type="text"
            placeholder="Buscar..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input"
          />

          <button className="button" onClick={handleGoCocktails}>Buscar</button>

          <button className="button" onClick={handleRandom}>Dime Algo Bonito</button>
        </div>
      </div>
    </div>
  )
}


export default Home