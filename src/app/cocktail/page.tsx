'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { getCocktails } from '@/app/lib/api/cocktail';
import { Cocktail } from '@/app/types';
import { uselista } from '@/context/ListContext';

const CocktailPage = () => {
    const router = useRouter();
    const searchParams = useSearchParams();
    const name = searchParams.get('name')?.trim() ?? '';
    const [loading, setLoading] = useState(false);
    const [results, setResults] = useState<Cocktail[]>([]);



    useEffect(() => {
        const nameLimpio = name.trim();

        if (!nameLimpio) {
            setResults([]);
            return;
        }

        setLoading(true);

        getCocktails(nameLimpio)
            .then((data) => setResults(data))
            .catch(() => setResults([]))
            .finally(() => setLoading(false));
    }, [name]);
    const { addLista, addFavorito } = uselista();




    return (
        <div className="cocktailcontainer">
            <div className="cocktailpage">
                <h1 className="cocktailtitle">Cockteles</h1>

                <button
                    className='cocktail-button'
                    onClick={() => {
                        router.push('/AddCocktel');
                    }}

                >

                    Ir a AddList

                </button>

                <button
                    className='cocktail-button'
                    onClick={() => {
                        router.push('/favoritos');
                    }}

                >

                    Ir a Favoritos

                </button>

                {loading && <p className="LOADING">Buscando...</p>}

                {!loading && !name && (
                    <p className="cocktail-page-info">Busca un cocktail desde la pantalla principal.</p>
                )}

                {!loading && name && results.length === 0 && (
                    <p className="cocktailpage">No se encontraron cocktails para "{name}".</p>
                )}

                <div className="list">

                    {results.map((cocktail) => (
                        <div key={cocktail.idDrink} className="cocktail-item">
                            <h2 className="cocktail-name">{cocktail.strDrink}</h2>
                            <img src={cocktail.strDrinkThumb} alt={cocktail.strDrink}></img>
                            <button
                                className="cocktail-button"
                                onClick={() => router.push(`/cocktail/${cocktail.idDrink}`)}
                            >
                                Ver detalle
                            </button>

                            <button
                                className='cocktail-button'
                                onClick={() => {
                                    addLista(
                                        cocktail
                                    );
                                }}

                            >

                                Añadir Lista

                            </button>

                            <button
                                className='cocktail-button'
                                onClick={() => {
                                    // Guardamos por separado en la colección de favoritos.
                                    addFavorito(
                                        cocktail
                                    );
                                }}

                            >

                                Añadir Favorito

                            </button>


                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default CocktailPage;