const axios = require("axios");

// New API endpoint (random dog image)
const API_URL = "https://dog.ceo/api/breeds/image/random";

/* ----------------------- 1. Callback Example ----------------------- */
function getDogWithCallback(cb) {
  axios
    .get(API_URL)
    .then((res) => cb(null, res.data))
    .catch((err) => cb(err, null));
}

/* ----------------------- 2. Promise Example ----------------------- */
function getDogWithPromise() {
  return axios.get(API_URL).then((res) => res.data);
}

/* ----------------------- 3. Async/Await Example ----------------------- */
async function getDogWithAsyncAwait() {
  try {
    const res = await axios.get(API_URL);
    return res.data;
  } catch (err) {
    throw err;
  }
}

/* ----------------------- Run all three ----------------------- */
console.log("🐶 Using Callback:");
getDogWithCallback((err, data) => {
  if (err) {
    console.error("Callback Failed:", err);
  } else {
    console.log("Callback Success:", data);
  }
});

console.log("\n🐕 Using Promise:");
getDogWithPromise()
  .then((data) => console.log("Promise Success:", data))
  .catch((err) => console.error("Promise Failed:", err));

console.log("\n🐩 Using Async/Await:");
(async () => {
  try {
    const data = await getDogWithAsyncAwait();
    console.log("Async/Await Success:", data);
  } catch (err) {
    console.error("Async/Await Failed:", err);
  }
})();
