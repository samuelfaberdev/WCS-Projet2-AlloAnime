import React from "react";
import SearchResult from "../components/SearchResult/SearchResult";

function AventurePage() {
  const url = `${import.meta.env.VITE_API_URL}/anime?type=tv&genres=2`;
  return <SearchResult url={url} />;
}

export default AventurePage;
