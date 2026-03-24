import { useState } from "react";
import Navbar from "./Components/Nav";
import BranchSelector from "./Components/BranchSelector";
import ReviewsList from "./Components/ReviewsList";

function App() {
  const [selectedBranch, setSelectedBranch] = useState("");
  console.log("Selected branch ID:", selectedBranch);

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <BranchSelector
        selectedBranch={selectedBranch}
        onBranchChange={setSelectedBranch}
      />
      

      {/* IMPORTANT: branchId */}
      <ReviewsList branchId={selectedBranch} />
    </div>
  );
}

export default App;
