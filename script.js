const apiKey = "24963bca491245e285f2ea11c5081d34";

async function getNews() {
  const query = document.getElementById("search").value;

  if (!query) {
    alert("Enter a topic first!");
    return;
  }

  console.log("Searching for:", query);

  const url = `https://newsapi.org/v2/everything?q=${query}&apiKey=${apiKey}`;

  try {
    const res = await fetch(url);
    console.log("Response:", res);

    const data = await res.json();
    console.log("FULL DATA:", data);

    const container = document.getElementById("news-container");

    if (!data.articles) {
      container.innerHTML = `<p>Error: ${data.message}</p>`;
      return;
    }

    container.innerHTML = data.articles.slice(0, 4).map((article, index) => `
     <div class="card">
    <div class="card-top">
      <span class="number">0${index + 1}</span>
      <span class="tag">TRENDING</span>
    </div>

    <h3>${article.title}</h3>

    <p>${article.description || "No description available"}</p>

    <div class="card-bottom">
      <a href="${article.url}" target="_blank">Read More →</a>
    </div>
  </div>
    `).join("");

  } catch (error) {
    console.error("ERROR:", error);
  }
}

