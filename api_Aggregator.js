console.log("=============Problem 11: API Data Aggregator===============")

async function get_User_Post_Counts() {
  try {
    const [usersRes, postsRes] = await Promise.all([
      fetch("https://jsonplaceholder.typicode.com/users"),
      fetch("https://jsonplaceholder.typicode.com/posts")
    ]);
    const users = await usersRes.json();
    const posts = await postsRes.json();

    const counts = {};
    users.forEach(u => counts[u.id] = 0);
    posts.forEach(p => counts[p.userId]++);
    return counts;
  } catch (e) {
    console.error("Error:", e);
    return {};
  }
}
get_User_Post_Counts().then(console.log);
