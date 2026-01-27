interface Env {}

export const onRequest: PagesFunction<Env> = async (context) => {
  const url = new URL(context.request.url);
  const query = url.searchParams.get("q")?.toLowerCase() || "";

  // In a real app with 60 pages, we'd need a better strategy (e.g., caching, or a real search endpoint if available).
  // For this demo, we'll fetch the first 5 pages to get a good sample of characters (approx 100).
  const fetches = [1, 2, 3, 4, 5].map((page) =>
    fetch(`https://thesimpsonsapi.com/api/characters?page=${page}`).then((r) => r.json()),
  );

  try {
    const results = await Promise.all(fetches);
    // Flatten results
    let allCharacters: any[] = [];
    results.forEach((data: any) => {
      if (data.results) {
        allCharacters = [...allCharacters, ...data.results];
      }
    });

    const filtered = allCharacters.filter((char: any) => char.name.toLowerCase().includes(query));

    // Limit to top 10 for typeahead
    const sliced = filtered.slice(0, 10);

    return new Response(JSON.stringify(sliced), {
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*", // For local dev if needed, though pages dev handles this
      },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: "Failed to fetch characters" }), { status: 500 });
  }
};
