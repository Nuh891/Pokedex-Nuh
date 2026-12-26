export const TYPE_CHART = {
  Normal: {
    double: [],
    half: ["Rock", "Steel"],
    none: ["Ghost"],
  },
  Fire: {
    double: ["Bug", "Steel", "Grass", "Ice"],
    half: ["Rock", "Fire", "Water", "Dragon"],
    none: [],
  },
  Water: {
    double: ["Ground", "Rock", "Fire"],
    half: ["Water", "Grass", "Dragon"],
    none: [],
  },
  Electric: {
    double: ["Flying", "Water"],
    half: ["Grass", "Electric", "Dragon"],
    none: ["Ground"],
  },
  Grass: {
    double: ["Ground", "Rock", "Water"],
    half: ["Flying", "Poison", "Bug", "Steel", "Fire", "Grass", "Dragon"],
    none: [],
  },
  Ice: {
    double: ["Flying", "Ground", "Grass", "Dragon"],
    half: ["Steel", "Fire", "Water", "Ice"],
    none: [],
  },
  Fighting: {
    double: ["Normal", "Rock", "Steel", "Ice", "Dark"],
    half: ["Flying", "Poison", "Bug", "Psychic", "Fairy"],
    none: ["Ghost"],
  },
  Poison: {
    double: ["Grass", "Fairy"],
    half: ["Poison", "Ground", "Rock", "Ghost"],
    none: ["Steel"],
  },
  Ground: {
    double: ["Poison", "Rock", "Steel", "Fire", "Electric"],
    half: ["Bug", "Grass"],
    none: ["Flying"],
  },
  Flying: {
    double: ["Fighting", "Bug", "Grass"],
    half: ["Rock", "Steel", "Electric"],
    none: [],
  },
  Psychic: {
    double: ["Fighting", "Poison"],
    half: ["Steel", "Psychic"],
    none: ["Dark"],
  },
  Bug: {
    double: ["Grass", "Psychic", "Dark"],
    half: ["Fighting", "Flying", "Poison", "Ghost", "Steel", "Fire", "Fairy"],
    none: [],
  },
  Rock: {
    double: ["Flying", "Bug", "Fire", "Ice"],
    half: ["Fighting", "Ground", "Steel"],
    none: [],
  },
  Ghost: {
    double: ["Ghost", "Psychic"],
    half: ["Dark"],
    none: ["Normal"],
  },
  Dragon: {
    double: ["Dragon"],
    half: ["Steel"],
    none: ["Fairy"],
  },
  Dark: {
    double: ["Ghost", "Psychic"],
    half: ["Fighting", "Dark", "Fairy"],
    none: [],
  },
  Steel: {
    double: ["Rock", "Ice", "Fairy"],
    half: ["Steel", "Fire", "Water", "Electric"],
    none: [],
  },
  Fairy: {
    double: ["Fighting", "Dragon", "Dark"],
    half: ["Poison", "Steel", "Fire"],
    none: [],
  },
};
