import { useEffect, useRef, useState } from "react";

const SEARCH_DELAY = 200;

export default function SearchBox({ query, onSearch, className }) {
  const [text, setText] = useState(query);
  const lastSearch = useRef(query);

  useEffect(() => {
    if (query !== lastSearch.current) {
      lastSearch.current = query;
      setText(query);
    }
  }, [query]);

  useEffect(() => {
    if (text === lastSearch.current) {
      return;
    }

    const timer = setTimeout(() => {
      lastSearch.current = text;
      onSearch(text);
    }, text === "" ? 0 : SEARCH_DELAY);

    return () => clearTimeout(timer);
  }, [text, onSearch]);

  return (
    <input
      type="search"
      value={text}
      onChange={e => setText(e.target.value)}
      placeholder="Name or number"
      className={className}
    />
  );
}
