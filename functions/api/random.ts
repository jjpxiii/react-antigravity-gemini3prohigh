interface Env {}

export const onRequest: PagesFunction<Env> = async (context) => {
  // Fetch a random page first (1 to 60)
  const randomPage = Math.floor(Math.random() * 60) + 1;

  try {
    const response = await fetch(`https://thesimpsonsapi.com/api/characters?page=${randomPage}`);
    const data: any = await response.json();

    if (data.results && data.results.length > 0) {
      const randomChar = data.results[Math.floor(Math.random() * data.results.length)];
      return new Response(JSON.stringify(randomChar), {
        headers: { "Content-Type": "application/json" },
      });
    }

    return new Response(JSON.stringify({ error: "No characters found" }), { status: 404 });
  } catch (error) {
    return new Response(JSON.stringify({ error: "Failed to fetch random character" }), {
      status: 500,
    });
  }
};
