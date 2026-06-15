import { createInterface } from "readline/promises";
import { getCommands } from "./clicommand.js";
import { State } from "./state.js";

export function cleanInput(input: string): string[] {
  return input
    .split(" ")
    .map((word) => word.trim().toLowerCase())
    .filter((word) => word.length > 0);
}

export function startREPL(state: State) {
  const rl = state.readline;
  rl.prompt();

  rl.on("line", async(line) => {
    const cleanedInput = cleanInput(line);
    if (cleanedInput.length === 0) {
      rl.prompt();
      return;
    }
    const commands = getCommands();
    const command = commands[cleanedInput[0]];
    if (command) {
      try {
        await command.callback(state, ...cleanedInput.slice(1));
      } catch(err) {
        console.log('Network error');
      }
    } else {
      console.log("Unknown command");
    }
    rl.prompt();
  }).on("close", () => {
    console.log("Exiting Pokedex REPL. Goodbye!");
    process.exit(0);
  });
}
