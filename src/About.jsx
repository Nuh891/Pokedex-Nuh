import { Link } from "react-router";
import PageShell from "./PageShell.jsx";
import { textLink } from "./linkStyles.js";

export default function About() {
  return (
    <PageShell>
      <h1 className="text-4xl font-bold">
        About this Pokédex
      </h1>

      <p>
        This Pokédex covers all 251 Pokémon from Kanto and Johto. You can
        browse them, build a team of six, compare two Pokémon and test
        yourself in the quiz. Please enjoy your time in the POKEDEX.
      </p>

      <Link to="/" className={textLink}>
        Back to home
      </Link>
    </PageShell>
  );
}