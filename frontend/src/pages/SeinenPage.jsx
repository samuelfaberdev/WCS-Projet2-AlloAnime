import SearchResult from "../components/SearchResult/SearchResult";

function SeinenPage() {
  const url = `${import.meta.env.VITE_API_URL}/anime?type=tv&genres=42`;
  return <SearchResult url={url} />;
}

export default SeinenPage;
