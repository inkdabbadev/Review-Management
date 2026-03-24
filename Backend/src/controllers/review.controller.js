import Branch from "../models/Branch.js";
import Review from "../models/Review.js";

export const getReviews = async (req, res) => {
  try {
    const { branchId } = req.query;

    if (!branchId) {
      return res.json({ reviews: [] });
    }

    // Find branch
    const branch = await Branch.findById(branchId);

    if (!branch || !branch.locationId) {
      return res.json({ reviews: [] });
    }

    // Call Google Places API (latest 5)
    const url = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${branch.locationId}&fields=reviews&key=${process.env.GOOGLE_API_KEY}`;

    const response = await fetch(url);
    const data = await response.json();

    const googleReviews = data.result?.reviews || [];

    //  Normalize & prepare inserts
    for (const r of googleReviews) {
      const rating = r.rating || 0;
      const content = r.text?.trim() || "";

      let severity = "positive";
      if (rating <= 1 && content.length > 0) severity = "critical";
      else if (rating <= 3 && content.length > 0) severity = "negative";

      try {
        await Review.create({
          branch: branch._id,
          author: r.author_name || "Anonymous",
          rating,
          content,
          timeText: r.relative_time_description || "",
          googleTime: r.time,
          severity,
          source: "google",
        });
      } catch (err) {
        // Ignore duplicate key errors safely
        if (err.code !== 11000) {
          console.error("Review insert error:", err.message);
        }
      }
    }

    //  Fetch ALL stored reviews for this branch
    const storedReviews = await Review.find({ branch: branchId })
      .sort({ googleTime: -1, createdAt: -1 });

    res.json({ reviews: storedReviews });

  } catch (error) {
    console.error("Get reviews error:", error);
    res.status(500).json({ reviews: [] });
  }
};
