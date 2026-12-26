import { Link } from "react-router";
import PageShell from "./PageShell.jsx";
import { textLink } from "./linkStyles.js";

export default function Credits() {
  return (
    <PageShell>
      <h1 className="text-4xl font-bold">
        Credits
      </h1>

      <p>
        Built by Mohammad Nuh during the CodingBN web development course.
        Pokémon facts and pictures come from PokéAPI.
      </p>

      <Link to="/" className={textLink}>
        Back to home
      </Link>
    </PageShell>
  );
}