"use client";

import { Cocktail } from "@/app/types";
import { useRouter } from "next/navigation";

type CocktailCardProps = {
    cocktail: Cocktail;

};

const CocktailCard = ({ cocktail }: CocktailCardProps) => {
    
    const router=useRouter()

    return (
        <div className="cocktail">

            <button  onClick={() => router.push("/")}>← Volver</button>
            <h2 className="NombreCocktel">{cocktail.strDrink}</h2>            
                <div className="cocktailinfo">
                    <img src={cocktail.strDrinkThumb} alt={cocktail.strDrink} className="cocktailimagen" />
                    <p className="cocktailtext"><strong>Categoría:</strong> {cocktail.strCategory}</p>
                    <p className="cocktailtext"><strong>¿Es alcohólico?:</strong> {cocktail.strAlcoholic}</p>
                    <p className="cocktailtext"><strong>Vaso:</strong> {cocktail.strGlass}</p>
                    <p className="cocktailtext"><strong>Instrucciones:</strong> {cocktail.strInstructions}</p>

                    <div>
                        <p className="cocktailtext"><strong>Ingredientes:</strong></p>
                        <ul className="cocktail-card-ingredients">
                            {cocktail.strIngredient1 && <li>{cocktail.strIngredient1}</li>}
                            {cocktail.strIngredient2 && <li>{cocktail.strIngredient2}</li>}
                            {cocktail.strIngredient3 && <li>{cocktail.strIngredient3}</li>}
                            {cocktail.strIngredient4 && <li>{cocktail.strIngredient4}</li>}
                            {cocktail.strIngredient5 && <li>{cocktail.strIngredient5}</li>}
                            {cocktail.strIngredient6 && <li>{cocktail.strIngredient6}</li>}
                            {cocktail.strIngredient7 && <li>{cocktail.strIngredient7}</li>}
                            {cocktail.strIngredient8 && <li>{cocktail.strIngredient8}</li>}
                            {cocktail.strIngredient9 && <li>{cocktail.strIngredient9}</li>}
                            {cocktail.strIngredient10 && <li>{cocktail.strIngredient10}</li>}
                            {cocktail.strIngredient11 && <li>{cocktail.strIngredient11}</li>}
                            {cocktail.strIngredient12 && <li>{cocktail.strIngredient12}</li>}
                            {cocktail.strIngredient13 && <li>{cocktail.strIngredient13}</li>}
                            {cocktail.strIngredient14 && <li>{cocktail.strIngredient14}</li>}
                            {cocktail.strIngredient15 && <li>{cocktail.strIngredient15}</li>}
                        </ul>
                    </div>
                </div>
        </div>
    );
};

export default CocktailCard;