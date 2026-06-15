import { createInterface, type Interface } from "readline";
import { getCommands } from "./clicommand.js";
import { PokeAPI, PokemonDetailed } from "./pokeapi.js";

export type State = {
  readline: Interface;
  commands: Record<string, CLICommand>;
  pokemonApi: PokeAPI,
  nextLocationsURL: string | null,
  prevLocationsURL: string | null,
  pokedex: Record<string, PokemonDetailed>
};

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State, ...args: string[]) => Promise<void>;
};

export function initState(): State {
  const readline = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "Pokedex > ",
  });
  const commands = getCommands();

  return {
    readline,
    commands,
    pokemonApi: new PokeAPI(),
    nextLocationsURL: null,
    prevLocationsURL: null,
    pokedex: {}
  };
}