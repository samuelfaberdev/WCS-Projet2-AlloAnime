import { useParams } from "react-router-dom";
import SearchResult from "../components/SearchResult/SearchResult";

export function Search() {
  const { recherche } = useParams();

  return (
    <div>
      {recherche === "" ? (
        <SearchResult
          url={`${import.meta.env.VITE_API_URL}/anime?type=tv&limit=25`}
        />
      ) : (
        <SearchResult
          url={`${
            import.meta.env.VITE_API_URL
          }/anime?type=tv&limit=25&q=${recherche}`}
        />
      )}
    </div>
  );
}

export function SearchWithoutParams() {
  // On rentre dans ce composant si l'url resemble à : /search/ ou /search
  return (
    <div>
      <SearchResult
        url={`${import.meta.env.VITE_API_URL}/anime?type=tv&limit=25`}
      />
    </div>
  );
}
