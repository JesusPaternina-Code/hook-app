import useCounter from "../hooks/useCounter";
import usePokemon from "../hooks/usePokemon";

export const PokemonPage = () => {
  const { counter, increment, decrement } = useCounter();
  const { pokemon, isLoading, formattedId } = usePokemon({ id: counter });
  //CONDITIONS
  if (isLoading) {
    {
      console.log(`CARGANDO...`);
    }
    return (
      <div className="bg-gradient flex flex-col items-center">
        <h1 className="text-2xl font-thin text-white">Pokémon</h1>
        <h3 className="text-xl font-bold text-white">Cargando...</h3>
      </div>
    );
  }
  if (!pokemon) {
    {
      console.log(`NO ENCONTRADO`);
    }
    //PAINTING
    return (
      <div className="bg-gradient flex flex-col items-center">
        <h1 className="text-2xl font-thin text-white">Pokémon</h1>
        <h3 className="text-xl font-bold text-white">
          #{formattedId} No encontrado...
        </h3>

        <div className="flex gap-2">
          <button
            onClick={decrement}
            className="bg-blue-500 text-white px-4 py-2 rounded-md cursor-pointer"
          >
            Anterior
          </button>

          <button
            onClick={increment}
            className="bg-blue-500 text-white px-4 py-2 rounded-md cursor-pointer"
          >
            Siguiente
          </button>
        </div>
      </div>
    );
  }
  return (
    <div className="bg-gradient flex flex-col items-center">
      <h1 className="text-2xl font-thin text-white">Pokémon</h1>
      <h3 className="text-xl font-bold text-white">
        #{formattedId} {pokemon?.name}
      </h3>
      <img src={pokemon.imageUrl} alt="" />

      <div className="flex gap-2">
        <button
          onClick={decrement}
          className="bg-blue-500 text-white px-4 py-2 rounded-md cursor-pointer"
        >
          Anterior
        </button>

        <button
          onClick={increment}
          className="bg-blue-500 text-white px-4 py-2 rounded-md cursor-pointer"
        >
          Siguiente
        </button>
      </div>
    </div>
  );
};
