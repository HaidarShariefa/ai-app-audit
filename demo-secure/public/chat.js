// Runs in the visitor's browser. It talks only to our own server: there is no model key here.
async function ask(message) {
  const res = await fetch("/chat", {
    method: "POST",
    headers: { "content-type": "application/json", authorization: `Bearer ${sessionStorage.getItem("session")}` },
    body: JSON.stringify({ message }),
  });
  const data = await res.json().catch(() => ({}));
  const line = document.createElement("p");
  line.textContent = res.ok ? data.reply : "Sorry, something went wrong. Please try again."; // plain text, never HTML
  document.querySelector("#chat").append(line);
}
