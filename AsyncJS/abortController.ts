const controller = new AbortController();
fetch("https://dummyjson.com/test", {
  signal: controller.signal,
})
  .then((res) => res.json())
  .then(console.log);
setTimeout(() => {
  controller.abort();
}, 1000);

fetch("https://dummyjson.com/not-found/23423")
  .then((response) => {
    console.log("OK?:", response.ok);
    if (!response.ok) {
      throw new Error("Something went wrong");
    }
    console.log("RESOLVED");
  })
  .catch((e) => {
    console.log("REJECTED");
    console.error(e.message);
  });
