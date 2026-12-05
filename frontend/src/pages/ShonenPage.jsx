import React from "react";
import SearchResult from "../components/SearchResult/SearchResult";

function ShonenPage() {
  const url = `${import.meta.env.VITE_API_URL}/anime?type=tv&genres=27`;
  return <SearchResult url={url} />;
}

export default ShonenPage;
