import { TYPE_NAMES, getType } from "./pokeApi.js";

function includesType(typeList, typeName) {
  return typeList.some((item) => item.name === typeName.toLowerCase());
}

function getMultiplier(attackType, typeData) {
  const relations = typeData.damage_relations;

  if (includesType(relations.no_damage_from, attackType)) {
    return 0;
  }

  if (includesType(relations.half_damage_from, attackType)) {
    return 0.5;
  }

  if (includesType(relations.double_damage_from, attackType)) {
    return 2;
  }

  return 1;
}

export async function getTypeMatchups(types) {
  const typeResponses = await Promise.all(types.map(getType));

  return TYPE_NAMES.map((attackType) => {
    let multiplier = 1;

    typeResponses.forEach((typeData) => {
      multiplier = multiplier * getMultiplier(attackType, typeData);
    });

    return { type: attackType, multiplier };
  });
}



export async function getTeamAnalysis(members) {
  const memberMatchups = await Promise.all(
    members.map((pokemon) => getTypeMatchups(pokemon.types))
  );

  const teamTypes = [...new Set(members.flatMap((pokemon) => pokemon.types))];
  const typeResponses = await Promise.all(teamTypes.map(getType));

  return TYPE_NAMES.map((typeName, index) => {
    const multipliers = memberMatchups.map((matchups) => matchups[index].multiplier);

    return {
      type: typeName,
      weakCount: multipliers.filter((number) => number > 1).length,
      resistCount: multipliers.filter((number) => number < 1).length,
      isCovered: typeResponses.some((typeData) =>
        includesType(typeData.damage_relations.double_damage_to, typeName)
      ),
    };
  });
}