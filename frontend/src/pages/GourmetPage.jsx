import React from "react";
import SearchResult from "../components/SearchResult/SearchResult";

function GourmetPage() {
  const url = `${import.meta.env.VITE_API_URL}/anime?type=tv&genres=47`;
  return <SearchResult url={url} />;
}

export default GourmetPage;
