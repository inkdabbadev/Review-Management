import { useEffect, useState } from "react";

export default function BranchSelector({ selectedBranch, onBranchChange }) {
  const [branches, setBranches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openModal, setOpenModal] = useState(false);

  const [form, setForm] = useState({
    name: "",
    locationId: "",
  });

  useEffect(() => {
    fetch("https://review-management-back-xdsl.onrender.com/api/branches")
      .then((res) => res.json())
      .then((data) => {
        setBranches(data);

        if (data.length > 0 && !selectedBranch) {
          onBranchChange(data[0]._id);
        }

        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("https://review-management-back-xdsl.onrender.com/api/branches", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const newBranch = await res.json();

      // update dropdown instantly
      setBranches((prev) => [...prev, newBranch]);
      onBranchChange(newBranch._id);

      setOpenModal(false);
      setForm({ name: "", locationId: "" });

    } catch (err) {
      console.error("Failed to save branch", err);
    }
  };

  if (loading) {
    return (
      <div className="w-full py-6 text-center text-sm">
        Loading branches...
      </div>
    );
  }

  return (
    <>
      {/* Selector Row */}
      <div className="w-full bg-white py-6 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 flex justify-center">
          <div className="flex items-center gap-2 w-full max-w-md">

            {/* Branch Select */}
            <div className="relative flex-1">
              <select
                value={selectedBranch}
                onChange={(e) => onBranchChange(e.target.value)}
                className="w-full appearance-none border border-gray-400
                           bg-gray-200 px-4 py-3 pr-10 text-sm"
              >
                {branches.map((branch) => (
                  <option key={branch._id} value={branch._id}>
                    {branch.name}
                  </option>
                ))}
              </select>

              <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2">
                <svg
                  className="h-4 w-4 text-gray-600"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>

            {/* ➕ Button */}
            <button
              onClick={() => setOpenModal(true)}
              className="h-[44px] w-[44px]
                         flex items-center justify-center
                         border border-green-600
                         text-green-600
                         hover:bg-green-600 hover:text-white
                         transition"
            >
              +
            </button>
          </div>
        </div>
      </div>

      {/* Modal */}
      {openModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="w-full max-w-sm bg-white rounded shadow-lg">

            <div className="bg-green-600 px-5 py-3 text-white font-medium">
              Add Branch
            </div>

            <form onSubmit={handleSubmit} className="p-5 space-y-4">
              <div>
                <label className="block text-xs mb-1 text-gray-600">
                  Branch Name
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  className="w-full border px-3 py-2 text-sm"
                  required
                />
              </div>

              <div>
                <label className="block text-xs mb-1 text-gray-600">
                  Location ID
                </label>

                <div className="relative">
                  <input
                    type="text"
                    value={form.locationId}
                    onChange={(e) =>
                      setForm({ ...form, locationId: e.target.value })
                    }
                    className="w-full border px-3 py-2 pr-10 text-sm focus:outline-none"
                    required
                  />

                  {/* ℹ️ Info Icon with Tooltip */}
                  <a
                    href="https://developers.google.com/maps/documentation/javascript/examples/places-placeid-finder"
                    target="_blank"
                    rel="noreferrer"
                    className="absolute right-3 top-1/2 -translate-y-1/2
                              text-gray-500 hover:text-green-600 group"
                  >
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M13 16h-1v-4h-1m1-4h.01M12 2a10 10 0 100 20 10 10 0 000-20z"
                      />
                    </svg>

                    {/* Tooltip */}
                    <span
                      className="pointer-events-none absolute right-6 top-1/2 -translate-y-1/2
                                whitespace-nowrap rounded bg-black px-2 py-1 text-[10px]
                                text-white opacity-0 group-hover:opacity-100 transition"
                    >
                      Find Place ID
                    </span>
                  </a>
                </div>
              </div>


              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setOpenModal(false)}
                  className="px-4 py-2 text-sm border"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-sm bg-green-600 text-white"
                >
                  Save
                </button>
              </div>
            </form>

          </div>
        </div>
      )}
    </>
  );
}
