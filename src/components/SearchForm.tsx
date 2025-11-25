import { useState } from "react";

export default function SearchForm({
  onSearch,
  loading,
}: {
  onSearch: (value: string) => void;
  loading: boolean;
}) {
  const [value, setValue] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!value.trim()) return;
    onSearch(value.trim());
    setValue("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        id="ip-input"
        placeholder="Search for any IP address or domain"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <button id="search-button" disabled={loading}>
        <img src="/images/icon-arrow.svg" alt="arrow submit" />
      </button>
    </form>
  );
}
