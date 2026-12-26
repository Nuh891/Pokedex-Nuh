import { buttonLink } from "./linkStyles.js";

export default function RequestError({ message, onRetry }) {
  return (
    <div className="space-y-3">
      <p role="alert" className="font-semibold text-danger">
        {message}
      </p>

      <button type="button" onClick={onRetry} className={buttonLink}>
        Try again
      </button>
    </div>
  );
}
