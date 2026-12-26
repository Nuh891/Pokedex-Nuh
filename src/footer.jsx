import { Link } from "react-router";
import { textLink } from "./linkStyles.js";

export default function Footer() {
  return (
    <footer className="space-y-2 py-10 text-center text-sm text-muted">
      <p>
        Created by Mohammad Nuh / 12 dec 2026
      </p>

      <p className="flex flex-wrap justify-center gap-4">
        <Link to="/credits" className={textLink}>
          Credits
        </Link>

        <Link to="/?view=list" className={textLink}>
          Pokémon list
        </Link>


        
      </p>
    </footer>
  );
}