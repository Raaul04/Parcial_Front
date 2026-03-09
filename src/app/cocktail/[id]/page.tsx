'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { getCocktailById } from '@/app/lib/api/cocktail';
import { Cocktail } from '@/app/types';
import CocktailCard from '@/app/components/CocktailCard';

const CocktailDetailPage = () => {
	const { id } = useParams();
	
	const [loading, setLoading] = useState(false);
	
	const [cocktail, setCocktail] = useState<Cocktail | null>(null);

	useEffect(() => {
		if (!id) return;

		setLoading(true);

		getCocktailById(id as string)
			.then((data) => setCocktail(data))
			.catch(() => setCocktail(null))
			.finally(() => setLoading(false));
	}, [id]);

	return (
		<div className="cocktail-detalle">
			<div className="cocktail-card">
				<h1 className="cocktail-titulo">Detalle del Cocktail</h1>
				
				
				{loading && <p className="cocktail-loading">Buscando...</p>}

				{cocktail && <CocktailCard cocktail={cocktail} />}
			</div>
		</div>
	);
};

export default CocktailDetailPage;
