// verify-api.js
async function test() {
  try {
    console.log("Fetching page 1...");
    const res = await fetch("https://thesimpsonsapi.com/api/characters?page=1");
    const data = await res.json();
    console.log("Page 1 keys:", Object.keys(data));

    if (data.results && Array.isArray(data.results)) {
      console.log("Results is an array with length:", data.results.length);
      console.log("First item:", data.results[0]);
    } else {
      console.log("Unexpected structure:", data);
    }

    // Test logic from search.ts
    const fetches = [1].map((page) =>
      fetch(`https://thesimpsonsapi.com/api/characters?page=${page}`).then((r) => r.json()),
    );
    const results = await Promise.all(fetches);
    let allCharacters = [];
    results.forEach((d) => {
      if (d.results) {
        allCharacters = [...allCharacters, ...d.results];
      }
    });

    console.log("Total chars fetched from page 1:", allCharacters.length);
    const query = "homr"; // typo
    const filtered = allCharacters.filter((char) => char.name.toLowerCase().includes(query));
    console.log(`Filtered count for '${query}':`, filtered.length);

    const matchQuery = "homer";
    const filteredMatch = allCharacters.filter((char) =>
      char.name.toLowerCase().includes(matchQuery),
    );
    console.log(`Filtered count for '${matchQuery}':`, filteredMatch.length);
  } catch (e) {
    console.error("Error:", e);
  }
}

test();
