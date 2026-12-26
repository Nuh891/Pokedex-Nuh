import { Link } from "react-router";
import PageShell from "./PageShell.jsx";
import { textLink } from "./linkStyles.js";
import useDocumentTitle from "./useDocumentTitle.js";

export default function About() {
  useDocumentTitle("About");

  return (
    <PageShell>
      <h1 className="text-4xl font-bold">
        About this Pokédex
      </h1>

      <p>
        This Pokédex covers all 1025 Pokémon. You can
        browse them, build a team of six, compare two Pokémon and test
        yourself in the quiz. Please enjoy your time in the POKEDEX.
      </p>

      <Link to="/" className={textLink}>
        Back to home
      </Link>
    </PageShell>
  );
}