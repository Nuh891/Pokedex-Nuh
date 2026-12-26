

# Session 50 Tests: My Three-Slot Pokémon Team


<!-- I ran these in VS code with npm run dev, in order: 1.1, then 1.2, then 1.3. -->


<!-- This full team is the starting point for all three examples below. -->


## 1.1 Cancelled replacement

**Actions:** I set the Type filter to Normal so that only Eevee's card was showing, pressed **Add to team** on Eevee, and then pressed **Cancel**.

**Result:** When I tried to add Eevee, a message said "Eevee is waiting to join" and offered Replace Bulbasaur, Replace Charmander and Replace Squirtle, even though their cards were hidden by the filter. While I was choosing, the other team buttons were greyed out, but the filters still worked. After I pressed Cancel, my team stayed exactly the same, and Eevee's card went back to **Add to team**.


<!-- This shows Cancel keeps all three members. -->


## 1.2 Confirmed replacement

**Actions:** I made Bulbasaur captain, pressed **Add to team** on Eevee again, and this time chose **Replace Bulbasaur**.

**Result:** Eevee moved into Bulbasaur's spot at the top of the list, so my team became Eevee, Charmander and Squirtle, still with 3 of 3 members. The Captain badge disappeared because Bulbasaur, the captain, had been replaced, and Bulbasaur's card changed back to **Add to team**.


<!-- This shows the new Pokémon goes into the old member's slot, not to the end. -->


## 1.3 Restored team after a reload

**Actions:** I made Squirtle captain, set the Type filter to Fire so that Eevee and Squirtle were hidden, and then reloaded the page.

**Result:** My team came back in the same order, Eevee, Charmander and Squirtle, and Squirtle still had the **Captain** badge. Eevee and Squirtle were still listed in Your team even though their cards were hidden by the filter, and DevTools showed the saved team and captain under `pokedex-team-v1`.


<!-- The waiting Pokémon is never saved, so a reload never reopens a half-finished replacement. -->


## 2. The one Hook that owns my team

My whole team is controlled by one `useTeam` call in `src/App.jsx`:

`const team = useTeam(roster.map((pokemon) => pokemon.id));`

Because there is only one call, the cards and the Your team box always read the same team, so they always agree about who is on it. If I called `useTeam` a second time, it would create a separate team that the rest of the page wouldn't know about.

<!-- I pass the roster IDs so useTeam can ignore unknown IDs when it loads the saved team. -->

