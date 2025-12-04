// backend/server.js
const express = require("express");
const cors = require("cors");
const videos = require("./videosData");

const app = express();

// ⭐ IMPORTANT FOR DEPLOYMENT (Render, Railway, etc.)
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

/**
 * Simple health check
 */
app.get("/", (req, res) => {
  res.send("Broadcast2World Video Recommendation API is running 🚀");
});

/**
 * GET /api/videos
 * Query params:
 *   q           - free text requirement from user
 *   serviceType - optional filter (Explainer Video, Product Demo, etc.)
 *   industry    - optional filter (B2B SaaS, Tech Startup, etc.)
 */
app.get("/api/videos", (req, res) => {
  const { q = "", serviceType = "", industry = "" } = req.query;

  const query = q.toLowerCase();

  // Basic scoring: more matches = higher score
  const resultsWithScore = videos
    .map((video) => {
      let score = 0;

      // Free text relevance scoring
      if (query) {
        const text =
          (video.title +
            " " +
            video.description +
            " " +
            video.tags.join(" "))
            .toLowerCase();

        const words = query.split(/\s+/).filter(Boolean);

        words.forEach((w) => {
          if (text.includes(w)) score += 1;
        });
      }

      // Matching service type
      if (
        serviceType &&
        video.serviceType.toLowerCase() === serviceType.toLowerCase()
      ) {
        score += 2;
      }

      // Matching industry
      if (
        industry &&
        video.industry.toLowerCase().includes(industry.toLowerCase())
      ) {
        score += 1;
      }

      return { video, score };
    })

    // Filter out items with score=0, unless no filters used
    .filter((item) => {
      if (!query && !serviceType && !industry) return true;
      return item.score > 0;
    })

    // Sort highest score first
    .sort((a, b) => b.score - a.score)

    // Return only the video objects
    .map((item) => item.video);

  res.json({
    count: resultsWithScore.length,
    results: resultsWithScore,
  });
});

// ⭐ IMPORTANT: dynamic PORT for hosting
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
