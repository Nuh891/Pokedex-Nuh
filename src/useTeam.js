import { useEffect, useState } from "react";
import { POKEMON_COUNT } from "./pokeApi.js";

export const TEAM_KEY = "pokedex-team-v1";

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
    const stored = localStorage.getItem(TEAM_KEY);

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

  const [pendingId, setPendingId] = useState(null);

  useEffect(() => {
    saveTeam(team);
  }, [team]);

  const { memberIds, captainId } = team;

  const isChoosing = pendingId !== null;

  function toggleMember(id) {
    if (isChoosing) {
      return;
    }

    if (memberIds.includes(id)) {
      setTeam((current) => ({
        memberIds: current.memberIds.filter((memberId) => memberId !== id),
        captainId: current.captainId === id ? null : current.captainId,
      }));
    } else if (memberIds.length < TEAM_LIMIT) {
      setTeam((current) => ({
        ...current,
        memberIds: [...current.memberIds, id],
      }));
    } else {
      setPendingId(id);
    }
  }

  function replaceMember(oldId) {
    if (
      !isChoosing ||
      !memberIds.includes(oldId) ||
      memberIds.includes(pendingId)
    ) {
      return;
    }

    setTeam((current) => ({
      memberIds: current.memberIds.map((memberId) =>
        memberId === oldId ? pendingId : memberId
      ),
      captainId: current.captainId === oldId ? null : current.captainId,
    }));

    setPendingId(null);
  }

  function cancelReplacement() {
    setPendingId(null);
  }

  function makeCaptain(id) {
    if (isChoosing || !memberIds.includes(id)) {
      return;
    }

    setTeam((current) => ({
      ...current,
      captainId: id,
    }));
  }

  function moveMember(id, direction) {
    if (isChoosing) {
      return;
    }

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
    if (isChoosing) {
      return;
    }

    setTeam(emptyTeam);
  }

  return {
    memberIds,
    captainId,
    pendingId,
    isChoosing,
    toggleMember,
    replaceMember,
    cancelReplacement,
    makeCaptain,
    moveMember,
    clearTeam,
  };
}