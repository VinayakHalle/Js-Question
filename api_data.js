console.log("==================Problem 4: API Data Filter and Transform=====================================");

async function fetchTitlesByUser(userId) {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts");
    const posts = await res.json();
    return posts
      .filter(p => p.userId === userId)
      .map(p => p.title.toUpperCase());
  } catch (err) {
    console.error("Error fetching:", err);
    return [];
  }
}

fetchTitlesByUser(1).then(console.log);

