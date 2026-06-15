import { ShallowLocations } from "./pokeapi.js";
import { State } from "./state.js";

export async function commandMap(state: State): Promise<void> {
    let locs: ShallowLocations;
    if (state.nextLocationsURL) {
        locs = await state.pokemonApi.fetchLocations(state.nextLocationsURL);
    } else {
        locs = await state.pokemonApi.fetchLocations();
    }
    
    state.nextLocationsURL = locs.next;
    state.prevLocationsURL = locs.previous;
    for (const loc of locs.results) {
        console.log(`${loc.name}`);
    }
}