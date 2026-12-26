import { TYPE_NAMES } from "./pokeApi.js";
import { TYPE_CHART } from "./typeChart.js";

function getMultiplier(attackType, defendingType) {
  const attack = TYPE_CHART[attackType];

  if (attack.none.includes(defendingType)) return 0;
  if (attack.half.includes(defendingType)) return 0.5;
  if (attack.double.includes(defendingType)) return 2;

  return 1;
}

export function getTypeMatchups(types) {
  return TYPE_NAMES.map((attackType) => {
    let multiplier = 1;

    types.forEach((defendingType) => {
      multiplier = multiplier * getMultiplier(attackType, defendingType);
    });

    return { type: attackType, multiplier };
  });
}

export function getTeamAnalysis(members) {
  const memberMatchups = members.map((pokemon) => getTypeMatchups(pokemon.types));
  const teamTypes = [...new Set(members.flatMap((pokemon) => pokemon.types))];

  return TYPE_NAMES.map((typeName, index) => {
    const multipliers = memberMatchups.map((matchups) => matchups[index].multiplier);

    return {
      type: typeName,
      weakCount: multipliers.filter((number) => number > 1).length,
      resistCount: multipliers.filter((number) => number < 1).length,
      isCovered: teamTypes.some((teamType) => TYPE_CHART[teamType].double.includes(typeName)),
    };
  });
}
