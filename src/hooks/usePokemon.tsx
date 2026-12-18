import { useEffect, useState } from "react";

interface Pokemon {
    id: number;
    name: string;
    imageuRL: string;
}

interface Props {
    id: number;
}
const usePokemon = ({id}: Props) => {

    const [pokemon, setPokemon] = useState<Pokemon | null>(null);
    const [loadedId, setLoadedId] = useState<number | null>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let isCurrentRequest = true;

        const getPokemonById = async () => {
            try {
                const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
                if (!response.ok) {
                    throw new Error(`No se pudo cargar el Pokémon (${response.status})`);
                }

                const data = await response.json();
                if (!isCurrentRequest) return;

                setPokemon({
                    id,
                    name: data.name,
                    imageuRL: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`
                });
                setError(null);
            } catch (error) {
                if (!isCurrentRequest) return;

                setPokemon(null);
                setError(error instanceof Error ? error.message : String(error));
            } finally {
                if (isCurrentRequest) setLoadedId(id);
            }
        };

        void getPokemonById();
        return () => {
            isCurrentRequest = false;
        };
    }, [id]);
    

    return {
        // Properties
        isLoading: loadedId !== id,
        pokemon,
        error,

        formatedId: id.toString().padStart(3,'0'),

    }
}

export default usePokemon
