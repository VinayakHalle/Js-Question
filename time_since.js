console.log("===================Problem 8: Time Since Last Update===============================");


function time_Since(timestamp) {
  const now = new Date();
  const val = (now - new Date(timestamp)) / 1000;
  if (val < 0) return "in the future";
  if (val < 60) return `${Math.floor(val)} seconds ago`;
  if (val < 3600) return `${Math.floor(val/60)} minutes ago`;
  if (val < 86400) return `${Math.floor(val/3600)} hours ago`;
  return `${Math.floor(val/86400)} days ago`;
}
console.log(time_Since(new Date(Date.now() - 300000))); 
