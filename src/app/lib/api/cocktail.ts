import {  CocktailApiResponse } from "@/app/types";
import api from "./axios";



export const getCocktailRandom = async ()=> {
    const response = await api.get<CocktailApiResponse>(`random.php`);
    return response.data.drinks?.[0] ?? null;
}

export const getCocktailById = async (id: string)=> {
    const response = await api.get<CocktailApiResponse>(`lookup.php?i=${id}`);
    return response.data.drinks ? response.data.drinks[0] : null;
}


export const getCocktails = async (name: string) => {
    const response = await api.get<CocktailApiResponse>(`search.php?s=${name}`);
    return response.data.drinks ?? [];
}