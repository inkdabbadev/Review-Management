import Branch from "../models/Branch.js";

/**
 * CREATE BRANCH
 * saves: name + locationId
 */

export const createBranch = async (req, res) => {
  try {
    const { name, locationId } = req.body;

    if (!name || !locationId) {
      return res.status(400).json({
        message: "Branch name and Location ID are required",
      });
    }

    const branch = await Branch.create({
      name,
      locationId,
    });

    res.status(201).json(branch);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

/**
 * GET ALL BRANCHES
 */
export const getBranches = async (req, res) => {
  try {
    const branches = await Branch.find({ isActive: true }).sort({ createdAt: -1 });
    res.json(branches);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
