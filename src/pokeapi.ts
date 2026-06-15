import { Cache } from "./pokecache.js";

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  private static readonly cache = new Cache(60000);

  constructor() {}

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    const url = pageURL ? pageURL : `${PokeAPI.baseURL}/location-area/`;
    const cachedResponse = PokeAPI.cache.get<ShallowLocations>(url);
    if (cachedResponse) {
      return cachedResponse;
    }
    
    const response = await fetch(url, {
        method: "GET"
    });
    const data = await response.json();
    PokeAPI.cache.add(url, data);

    return data;
  }

  async fetchLocation(locationName: string): Promise<AreaLocation> {
    const url = `${PokeAPI.baseURL}/location-area/${locationName}`;
    const cachedResponse = PokeAPI.cache.get<AreaLocation>(url);
    if (cachedResponse) {
      return cachedResponse;
    }

    const response = await fetch(url, { 
        method: "GET"
    });
    const data = await response.json();
    PokeAPI.cache.add(url, data);

    return data;
  }

  async fetchPokemon(pokemonName: string): Promise<PokemonDetailed> {
    const url = `${PokeAPI.baseURL}/pokemon/${pokemonName}`;
    const cachedResponse = PokeAPI.cache.get<PokemonDetailed>(url);
    if (cachedResponse) {
      return cachedResponse;
    }

    const response = await fetch(url, { 
        method: "GET"
    });
    const data = await response.json();
    PokeAPI.cache.add(url, data);

    return data;
  }
}

export type ShallowLocations = {
  count: number
  next: string
  previous: any
  results: Result[]
};

export interface Result {
  name: string
  url: string
}

export type AreaLocation = {
  id: number
  name: string
  game_index: number
  encounter_method_rates: EncounterMethodRate[]
  location: Location
  names: Name[]
  pokemon_encounters: PokemonEncounter[]
};

export interface EncounterMethodRate {
  encounter_method: EncounterMethod
  version_details: VersionDetail[]
}

export interface EncounterMethod {
  name: string
  url: string
}

export interface VersionDetail {
  rate: number
  version: Version
}

export interface Version {
  name: string
  url: string
}

export interface Location {
  name: string
  url: string
}

export interface Name {
  name: string
  language: Language
}

export interface Language {
  name: string
  url: string
}

export interface PokemonEncounter {
  pokemon: Pokemon
  version_details: VersionDetail2[]
}

export interface Pokemon {
  name: string
  url: string
}

export interface PokemonDetailed {
  id: number
  name: string
  base_experience: number
  height: number
  weight: number
  stats: Stat[]
  types: Type[]
}

export interface Stat {
  base_stat: number
  effort: number
  stat: Stat2
}

export interface Stat2 {
  name: string
  url: string
}

export interface Type {
  slot: number
  type: Type2
}

export interface Type2 {
  name: string
  url: string
}

export interface VersionDetail2 {
  version: Version2
  max_chance: number
  encounter_details: EncounterDetail[]
}

export interface Version2 {
  name: string
  url: string
}

export interface EncounterDetail {
  min_level: number
  max_level: number
  condition_values: any[]
  chance: number
  method: Method
}

export interface Method {
  name: string
  url: string
}