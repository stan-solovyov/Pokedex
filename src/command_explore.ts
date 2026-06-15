import { State } from "./state.js";


export async function commandExplore(state: State, ...args: string[]): Promise<void> {
    if (args.length === 0) {
        console.log("Please provide a location name. Usage: explore <location_name>");
        return;
    }
    const locationName = args[0];
    const loc = await state.pokemonApi.fetchLocation(locationName);
    console.log(`Exploring ${loc.name}...`);
    console.log(`Found Pokemon:`);
    for (const encounter of loc.pokemon_encounters) {
        console.log(`- ${encounter.pokemon.name}`);
    }
}