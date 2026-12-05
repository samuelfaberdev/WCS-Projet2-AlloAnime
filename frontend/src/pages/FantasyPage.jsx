import React from "react";
import SearchResult from "../components/SearchResult/SearchResult";

function FantasyPage() {
  const url = `${import.meta.env.VITE_API_URL}/anime?type=tv&genres=10`;
  return <SearchResult url={url} />;
}

export default FantasyPage;
