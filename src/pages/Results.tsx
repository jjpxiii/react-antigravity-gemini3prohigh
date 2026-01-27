import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import CharacterCard, { Character } from "../components/CharacterCard";

const Results = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const [results, setResults] = useState<Character[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!query) return;

    const fetchResults = async () => {
      setLoading(true);
      try {
        // We reuse the search API.
        // Note: The /api/search function currently fetches top 100 approx.
        // Ideally we'd have a full search endpoint or handle pagination better for a "Results" page.
        // For this task, utilizing the same endpoint is sufficient if we assume the user just wants to see the list.
        const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
        if (res.ok) {
          const data = await res.json();
          setResults(data);
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, [query]);

  return (
    <div className="space-y-6">
      <div className="border-b-4 border-simpsons-yellow pb-4">
        <h2 className="text-3xl font-bold text-slate-800">
          Results for <span className="text-simpsons-blue">"{query}"</span>
        </h2>
        {!loading && <p className="text-gray-500 mt-1">Found {results.length} characters</p>}
      </div>

      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 animate-pulse">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-64 bg-gray-200 rounded-xl"></div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {results.map((char) => (
            <CharacterCard key={char.id} character={char} />
          ))}
          {results.length === 0 && (
            <div className="col-span-full text-center py-10">
              <p className="text-xl text-gray-500">D'oh! No characters found.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Results;
