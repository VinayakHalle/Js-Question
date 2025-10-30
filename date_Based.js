console.log("===================Problem 16: Data-Based Event Scheduler===========================")

function scheduleEvent(eventDate, start, end) {
  if (eventDate >= start && eventDate <= end) return "Event scheduled";
  return "Out of range";
}
console.log(scheduleEvent(new Date("2025-10-15"), new Date("2025-10-10"), new Date("2025-10-20")));
console.log(scheduleEvent(new Date("2025-09-30"), new Date("2025-10-10"), new Date("2025-10-20")));