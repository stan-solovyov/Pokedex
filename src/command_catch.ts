import { State } from "./state.js";


export async function commandCatch(state: State, ...args: string[]): Promise<void> {
    if (args.length === 0) {
        console.log("Please provide a Pokemon name. Usage: catch <pokemon_name>");
        return;
    }
    const pokemonName = args[0];
    const pokemon = await state.pokemonApi.fetchPokemon(pokemonName);
    console.log(`Throwing a Pokeball at ${pokemonName}...`);
    const catchSuccess = Math.random() > pokemon.base_experience / 100; // Adjusted catch chance based on base_experience
    if (catchSuccess) {
        console.log(`You caught ${pokemonName}!`);
        state.pokedex[pokemonName] = pokemon;
    } else {
        console.log(`${pokemonName} escaped!`);
    }
}
