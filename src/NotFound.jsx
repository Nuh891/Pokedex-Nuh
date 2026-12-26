import { Link } from "react-router";
import PageShell from "./PageShell.jsx";
import { textLink } from "./linkStyles.js";

export default function NotFound() {
  return (
    <PageShell>
      <h1 className="text-4xl font-bold">
        Page not found
      </h1>

      <p>
        This address is outside the Pokédex.
      </p>

      <Link to="/" className={textLink}>
        Back to home
      </Link>
    </PageShell>
  );
}