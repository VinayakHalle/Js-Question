console.log("================Problem 17: API Cache Simulator=============================")

const cache = {};
async function fetchWithCache(url) {
  if (cache[url]) {
    console.log("Cache hit:", url);
    return cache[url];
  }
  console.log("Cache miss:", url);
  const res = await fetch(url);
  const data = await res.json();
  cache[url] = data;
  return data;
}
fetchWithCache("https://jsonplaceholder.typicode.com/todos/1").then(console.log);
fetchWithCache("https://jsonplaceholder.typicode.com/todos/1").then(console.log);
