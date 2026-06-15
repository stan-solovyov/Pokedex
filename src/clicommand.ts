import { commandCatch } from "./command_catch.js";
import { commandExit } from "./command_exit.js";
import { commandExplore } from "./command_explore.js";
import { commandHelp } from "./command_help.js";
import { commandInspect } from "./command_inspect.js";
import { commandMap } from "./command_map.js";
import { commandMapb } from "./command_mapb.js";
import { commandPokedex } from "./command_pokedex.js";
import { CLICommand } from "./state.js";

export function getCommands(): Record<string, CLICommand> {
  return {
    exit: {
      name: "exit",
      description: "Exit the Pokedex",
      callback: commandExit,
    },
    help: {
      name: "help",
      description: "Displays a help message",
      callback: commandHelp,
    },
    map: {
      name: "map",
      description:
        "Displays the names of 20 location areas in the Pokemon world",
      callback: commandMap,
    },
    mapb: {
      name: "mapb",
      description:
        "Displays the names of 20 previous location areas in the Pokemon world",
      callback: commandMapb,
    },
    explore: {
      name: "explore",
      description:
        "Displays the details of a location area. Usage: explore <location_name>",
      callback: commandExplore,
    },
    catch: {
      name: "catch",
      description: "Catches a Pokemon. Usage: catch <pokemon_name>",
      callback: commandCatch,
    },
    inspect: {
      name: "inspect",
      description: "Inspects a Pokemon. Usage: inspect <pokemon_name>",
      callback: commandInspect,
    },
    pokedex: {
      name: "pokedex",
      description: "Displays the list of caught Pokemon",
      callback: commandPokedex,
    },
  }
}
