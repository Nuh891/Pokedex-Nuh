const otherTriggers = {
  "shed": "Level 20 with an empty team slot",
  "spin": "Spin",
  "meltan-candies": "400 Meltan Candy in Pokémon GO",
  "gimmighoul-coins": "Collect 999 Gimmighoul Coins",
  "three-defeated-bisharp": "Defeat 3 Bisharp holding a Leader's Crest",
  "three-critical-hits": "Land 3 critical hits in one battle",
  "tower-of-darkness": "Train in the Tower of Darkness",
  "tower-of-waters": "Train in the Tower of Waters",
  "recoil-damage": "Take recoil damage",
  "take-damage": "Take damage",
};

function readable(item) {
  if (item.name === "kings-rock") {
    return "King's Rock";
  }

  return item.name
    .split("-")
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(" ");
}

function describeTrigger(detail) {
  const trigger = detail.trigger.name;

  if (detail.min_level) {
    return `Level ${detail.min_level}`;
  }

  if (trigger === "use-item") {
    return detail.item ? `Use ${readable(detail.item)}` : "Use an item";
  }

  if (trigger === "trade") {
    return detail.trade_species ? `Trade for ${readable(detail.trade_species)}` : "Trade";
  }

  if (detail.used_move) {
    const count = detail.min_move_count ? ` ${detail.min_move_count} times` : "";
    return `Use ${readable(detail.used_move)}${count}`;
  }

  if (otherTriggers[trigger]) {
    return otherTriggers[trigger];
  }

  return "Level up";
}

function describeDetail(detail) {
  const parts = [describeTrigger(detail)];

  if (detail.min_happiness) parts.push("with high friendship");
  if (detail.min_affection) parts.push("with high affection");
  if (detail.min_beauty) parts.push("with high beauty");
  if (detail.held_item) parts.push(`holding ${readable(detail.held_item)}`);
  if (detail.known_move) parts.push(`knowing ${readable(detail.known_move)}`);
  if (detail.known_move_type) parts.push(`knowing a ${readable(detail.known_move_type)} move`);
  if (detail.min_damage_taken) parts.push(`(${detail.min_damage_taken} HP or more)`);
  if (detail.min_steps) parts.push(`after ${detail.min_steps} steps together`);
  if (detail.party_species) parts.push(`with ${readable(detail.party_species)} in the team`);
  if (detail.party_type) parts.push(`with a ${readable(detail.party_type)} type in the team`);
  if (detail.relative_physical_stats === 1) parts.push("with Attack above Defense");
  if (detail.relative_physical_stats === -1) parts.push("with Defense above Attack");
  if (detail.relative_physical_stats === 0) parts.push("with equal Attack and Defense");
  if (detail.gender) parts.push(detail.gender === 1 ? "(female)" : "(male)");
  if (detail.time_of_day) parts.push(`(${detail.time_of_day.replaceAll("-", " ")})`);
  if (detail.needs_overworld_rain) parts.push("in the rain");
  if (detail.turn_upside_down) parts.push("with the console upside down");
  if (detail.near_special_rock) parts.push("near a special rock");
  else if (detail.location) parts.push(`at ${readable(detail.location)}`);

  return parts.join(" ");
}

function isRegional(detail) {
  const forms = [detail.required_pokemon_form, detail.evolved_pokemon_form];

  return forms.some((form) => /alola|galar|hisui|paldea/.test(form?.name ?? ""));
}

export function describeEvolution(details) {
  if (details.length === 0) {
    return "";
  }

  const defaults = details.filter((detail) => detail.is_default);
  const usual = defaults.filter((detail) => !isRegional(detail));
  const chosen = [usual, defaults, details].find((list) => list.length > 0);
  const descriptions = [...new Set(chosen.map(describeDetail))];

  return descriptions.slice(0, 2).join(" or ");
}
