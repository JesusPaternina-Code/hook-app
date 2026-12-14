import { useEffect, useState } from "react";

interface Pokemon {
  id: number;
  name: string;
  imageUrl: string;
}

interface Props {
  id: number;
}

export const usePokemon = ({ id }: Props) => {
  //States
  const [pokemon, setPokemon] = useState<Pokemon | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  //Methods
  const getPokemonById = async (id: number) => {
    try {
      setIsLoading(true);
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
      if (!response.ok) {
        throw new Error(`Pokémon no encontrado (status: ${response.status})`);
      }
      const data = await response.json();

      setPokemon({
        id: id,
        name: data.name,
        imageUrl: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`,
      });
    } catch (error) {
      console.error(error);
      setPokemon(null);
    } finally {
      setIsLoading(false);
    }
  };

  //Effect
  useEffect(() => {
    getPokemonById(id);
  }, [id]);

  return {
    //Properties
    pokemon,
    isLoading,
    formattedId: id.toString().padStart(3, `0`),
  };
};

export default usePokemon;
