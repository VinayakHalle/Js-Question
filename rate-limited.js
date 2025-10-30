console.log("============Problem 6: Rate-Limited API Fetch==============");

async function rateLimitedFetch(limit = 3) {
  const url = "https://jsonplaceholder.typicode.com/users";
  for (let i = 1; i <= limit; i++) {
    const res = await fetch(`${url}/${i}`);
    const data = await res.json();
    console.log(`Fetched ${data.name} at ${new Date().toLocaleTimeString()}`);
    await new Promise(r => setTimeout(r, 2000)); // Wait 2s
  }
}
rateLimitedFetch();

