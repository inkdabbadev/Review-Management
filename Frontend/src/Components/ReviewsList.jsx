import { useEffect, useState } from "react";

export default function ReviewsList({ branchId }) {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!branchId) return;

    setLoading(true);

    fetch(`https://review-management-back-xdsl.onrender.com/api/reviews?branchId=${branchId}`)
      .then((res) => res.json())
      .then((data) => {
        setReviews(data.reviews || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch reviews", err);
        setLoading(false);
      });
  }, [branchId]);

  if (!branchId) {
    return (
      <p className="text-center mt-6 text-sm">
        Select a branch to view reviews
      </p>
    );
  }

  if (loading) {
    return (
      <p className="text-center mt-6 text-sm">
        Loading reviews...
      </p>
    );
  }

  // ===== LOGIC (UNCHANGED, JUST MOVED HERE) =====

  const total = reviews.length;

  const critical = reviews.filter(
    (r) => r.rating <= 1 && r.content?.length >= 1
  );

  const negative = reviews.filter(
    (r) => r.rating >= 2 && r.rating <= 3 && r.content?.length >= 1
  );

  const positive = reviews.filter(
    (r) => r.rating >= 4
  );

  const criticalProblems = [...critical].sort(
    (a, b) => a.rating - b.rating
  );

  const problems = [...negative].sort(
    (a, b) => a.rating - b.rating
  );

  return (
    <div className="max-w-7xl pb-5 mx-auto mt-6 px-4 space-y-10">

      {/* ===== STATS ===== */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

        <div className="bg-gray-300 rounded-lg p-6 text-center">
          <h1 className="text-4xl font-bold">{total}</h1>
          <p className="mt-2 text-sm font-semibold">Total Reviews</p>
        </div>

        <div className="bg-red-300 rounded-lg p-6 text-center">
          <h1 className="text-4xl font-bold text-red-800">
            {critical.length}
          </h1>
          <p className="mt-2 text-sm font-semibold">
            Critical Reviews
          </p>
        </div>

        <div className="bg-orange-200 rounded-lg p-6 text-center">
          <h1 className="text-4xl font-bold text-orange-700">
            {negative.length}
          </h1>
          <p className="mt-2 text-sm font-semibold">
            Negative Reviews
          </p>
        </div>

        <div className="bg-green-300 rounded-lg p-6 text-center">
          <h1 className="text-4xl font-bold text-green-700">
            {positive.length}
          </h1>
          <p className="mt-2 text-sm font-semibold">
            Positive Reviews
          </p>
        </div>

      </div>

      {/* ===== PROBLEM SECTIONS ===== */}
      <div className="flex flex-col md:flex-row gap-6">

        {/* CRITICAL */}
        <div className="flex-1 bg-red-100 rounded-xl p-6">
          <h2 className="text-lg font-bold mb-4 text-red-800">
            🚨 Critical Problems
          </h2>

          {criticalProblems.length === 0 ? (
            <p className="text-sm font-semibold text-green-700">
              🎉 No problems!!
            </p>
          ) : (
            <div className="space-y-4">
              {criticalProblems.map((p, i) => (
                <div
                  key={p._id}
                  className="flex gap-4 bg-white p-4 rounded-lg shadow"
                >
                  <div className="h-10 w-10 flex items-center justify-center rounded-full bg-red-600 text-white font-bold">
                    {i + 1}
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{p.content}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      Rating: {p.rating} / 5
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* NEGATIVE */}
        <div className="flex-1 bg-orange-50 rounded-xl p-6">
          <h2 className="text-lg font-bold mb-4 text-orange-700">
            ⚠️ Problems
          </h2>

          {problems.length === 0 ? (
            <p className="text-sm font-semibold text-green-700">
              🎉 No problems!!
            </p>
          ) : (
            <div className="space-y-4">
              {problems.map((p, i) => (
                <div
                  key={p._id}
                  className="flex gap-4 bg-white p-4 rounded-lg shadow"
                >
                  <div className="h-10 w-10 flex items-center justify-center rounded-full bg-orange-400 text-white font-bold">
                    {i + 1}
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{p.content}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      Rating: {p.rating} / 5
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
