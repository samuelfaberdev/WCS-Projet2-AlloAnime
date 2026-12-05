import SearchResult from "../components/SearchResult/SearchResult";

function ActionPage() {
  const API_URL = "https://jikan.aarecords.tech/v4";
  const url = `${API_URL}/anime?type=tv&genres=1&page=2&min_score=1&order_by=rank`;
  return <SearchResult url={url} />;
}

export default ActionPage;
