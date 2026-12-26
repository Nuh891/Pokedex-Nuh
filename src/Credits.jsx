import { Link } from "react-router";
import PageShell from "./PageShell.jsx";
import { textLink } from "./linkStyles.js";
import useDocumentTitle from "./useDocumentTitle.js";

export default function Credits() {
  useDocumentTitle("Credits");

  return (
    <PageShell>
      <h1 className="text-4xl font-bold">
        Credits
      </h1>

      <p>
        Built by Mohammad Nuh during the CodingBN web development course.
        Pokémon facts and pictures come from PokéAPI. Pokémon is a trademark
        of Nintendo, Creatures and GAME FREAK. The radar chart uses Recharts.
      </p>

      <Link to="/" className={textLink}>
        Back to home
      </Link>
    </PageShell>
  );
}