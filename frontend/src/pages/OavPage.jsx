import React from "react";
import SearchResult from "../components/SearchResult/SearchResult";

function OavPage() {
  const url = `${import.meta.env.VITE_API_URL}/anime?type=ova`;
  return <SearchResult url={url} />;
}

export default OavPage;
