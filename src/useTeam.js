import { useEffect, useState } from "react";
import { POKEMON_COUNT } from "./pokeApi.js";

const OLD_TEAM_KEY = "pokedex-team-v1";
const TEAM_KEY = "pokedex.team.v1";

// export const TEAM_LIMIT = 3;
export const TEAM_LIMIT = 6;
// change for asg

const emptyTeam = {
  memberIds: [],
  captainId: null,
};

function isPokemonId(id) {
  return Number.isInteger(id) && id >= 1 && id <= POKEMON_COUNT;
}

function loadTeam() {
  try {
    const stored = localStorage.getItem(TEAM_KEY) ?? localStorage.getItem(OLD_TEAM_KEY);

    if (!stored) {
      return emptyTeam;
    }

    const parsed = JSON.parse(stored);

    if (
      parsed === null ||
      typeof parsed !== "object" ||
      !Array.isArray(parsed.memberIds)
    ) {
      return emptyTeam;
    }

    const memberIds = [];

    for (const id of parsed.memberIds) {
      // const isValid = validIds.includes(id) && !memberIds.includes(id);
            const isValid = isPokemonId(id) && !memberIds.includes(id);

      if (isValid && memberIds.length < TEAM_LIMIT) {
        memberIds.push(id);
      }
    }

    const captainId = memberIds.includes(parsed.captainId)
      ? parsed.captainId
      : null;

    return { memberIds, captainId };
  } catch {
    return emptyTeam;
  }
}

function saveTeam(team) {
  try {
    localStorage.setItem(TEAM_KEY, JSON.stringify(team));
  } catch {
    return;
  }
}

// export default function useTeam(validIds) {
//   const [team, setTeam] = useState(() => loadTeam(validIds));

export default function useTeam() {
  const [team, setTeam] = useState(loadTeam);

  useEffect(() => {
    saveTeam(team);
  }, [team]);

  const { memberIds, captainId } = team;

  const isFull = memberIds.length >= TEAM_LIMIT;

  function toggleMember(id) {
    if (memberIds.includes(id)) {
      setTeam((current) => ({
        memberIds: current.memberIds.filter((memberId) => memberId !== id),
        captainId: current.captainId === id ? null : current.captainId,
      }));
    } else if (!isFull) {
      setTeam((current) => ({
        ...current,
        memberIds: [...current.memberIds, id],
      }));
    }
  }

  function makeCaptain(id) {
    if (!memberIds.includes(id)) {
      return;
    }

    setTeam((current) => ({
      ...current,
      captainId: id,
    }));
  }

  function moveMember(id, direction) {
    setTeam((current) => {
      const index = current.memberIds.indexOf(id);
      const newIndex = index + direction;

      if (
        index === -1 ||
        newIndex < 0 ||
        newIndex >= current.memberIds.length
      ) {
        return current;
      }

      const newOrder = [...current.memberIds];

      [newOrder[index], newOrder[newIndex]] = [newOrder[newIndex], newOrder[index]];

      return {
        ...current,
        memberIds: newOrder,
      };
    });
  }

  function clearTeam() {
    setTeam(emptyTeam);
  }

  return {
    memberIds,
    captainId,
    isFull,
    toggleMember,
    makeCaptain,
    moveMember,
    clearTeam,
  };
}