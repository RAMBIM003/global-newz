import { useState } from "react";
import { Search, Globe, Newspaper } from "lucide-react";

function NewsFeed() {
  const [articles, setArticles] = useState([]);
  const [query, setQuery] = useState("");
  const [country, setCountry] = useState("us");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const API_KEY = "079f789a91344ca2873e4f6217cc9bcd"; 

  const fetchNews = async () => {
    setLoading(true);
    setError("");
    setArticles([]);

    const url = query
      ? `https://newsapi.org/v2/everything?q=${query}&apiKey=${API_KEY}`
      : `https://newsapi.org/v2/top-headlines?country=${country}&apiKey=${API_KEY}`;

    try {
      const res = await fetch(url);
      const data = await res.json();
      if (res.ok) setArticles(data.articles);
      else setError(data.message || "Failed to load news");
    } catch {
      setError("Network error");
    }

    setLoading(false);
  };

  const heroArticle = articles[0];
  const otherArticles = articles.slice(1);

  return (
    <div style={{ maxWidth: "1200px", margin: "auto", fontFamily: "Segoe UI, sans-serif" }}>
      {}
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px 0" }}>
        <h1 style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <Newspaper size={28} /> Global Newz
        </h1>

        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <Search size={18} />
          <input
            type="text"
            placeholder="Search news..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{ padding: "6px" }}
          />

          <Globe size={18} />
          <select value={country} onChange={(e) => setCountry(e.target.value)} style={{ padding: "6px" }}>
            <option value="us">US</option>
            <option value="gb">UK</option>
            <option value="ke">Kenya</option>
            <option value="in">India</option>
          </select>

          <button onClick={fetchNews} style={{ padding: "6px 12px", cursor: "pointer" }}>Search</button>
        </div>
      </header>

      {loading && <p>Loading headlines...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {}
      {heroArticle && (
        <section style={{ display: "grid", gridTemplateColumns: "2fr 1fr", background: "white", marginBottom: "30px" }}>
          {heroArticle.urlToImage && <img src={heroArticle.urlToImage} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />}
          <div style={{ padding: "20px" }}>
            <span style={{ color: "gray", fontSize: "14px" }}>{heroArticle.source.name}</span>
            <h2>{heroArticle.title}</h2>
            <p>{heroArticle.description}</p>
            <a href={heroArticle.url} target="_blank" rel="noreferrer">Read full story →</a>
          </div>
        </section>
      )}

      {}
      <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "20px" }}>
        {otherArticles.map((article, idx) => (
          <article key={idx} style={{ background: "white" }}>
            {article.urlToImage && <img src={article.urlToImage} alt="" style={{ width: "100%", height: "160px", objectFit: "cover" }} />}
            <div style={{ padding: "15px" }}>
              <span style={{ fontSize: "13px", color: "gray" }}>{article.source.name}</span>
              <h3>{article.title}</h3>
              <a href={article.url} target="_blank" rel="noreferrer">Read →</a>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}

export default NewsFeed;

