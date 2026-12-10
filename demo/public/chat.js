// Runs in the visitor's browser.
const MODEL_API_KEY = "FAKE_model_provider_key_5e4d3c2b1a09";

async function ask(message) {
  const res = await fetch("https://api.model-provider.example/v1/messages", {
    method: "POST",
    headers: { "x-api-key": MODEL_API_KEY, "content-type": "application/json" },
    body: JSON.stringify({ model: "big-model", messages: [{ role: "user", content: message }] }),
  });
  document.querySelector("#chat").innerHTML += (await res.json()).text;
}
