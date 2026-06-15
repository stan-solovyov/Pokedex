import { State } from "./state.js";

export async function commandMapb(state: State): Promise<void> {
    let locs = null;
    if (state.prevLocationsURL) {
        locs = await state.pokemonApi.fetchLocations(state.prevLocationsURL);
        state.prevLocationsURL = locs.previous;
        for (const loc of locs.results) {
            console.log(`${loc.name}`);
        }
    } else {
        console.log("you're on the first page");
    }
}