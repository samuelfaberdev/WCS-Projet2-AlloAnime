import React from "react";
import SearchResult from "../components/SearchResult/SearchResult";

function FavorisPage() {
  const url = `${
    import.meta.env.VITE_API_URL
  }/anime?type=tv&min_score=8&order_by=rank`;
  return <SearchResult url={url} />;
}

export default FavorisPage;
