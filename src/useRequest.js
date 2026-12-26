import { useEffect, useState } from "react";

const emptyResult = { request: null, data: null, error: false };

export default function useRequest(request) {
  const [result, setResult] = useState(emptyResult);
  const [attempt, setAttempt] = useState(1);

  useEffect(() => {
    const controller = new AbortController();

    async function run() {
      try {
        const data = await request(controller.signal);

        if (!controller.signal.aborted) {
          setResult({ request, data, error: false });
        }
      } catch {
        if (!controller.signal.aborted) {
          setResult({ request, data: null, error: true });
        }
      }
    }

    run();

    return () => controller.abort();
  }, [request, attempt]);

  function retry() {
    setResult(emptyResult);
    setAttempt((previous) => previous + 1);
  }

  const isCurrent = result.request === request;

  return {
    data: isCurrent ? result.data : null,
    error: isCurrent && result.error,
    retry,
  };
}
