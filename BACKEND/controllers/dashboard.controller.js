import Issue from "../models/Issue.model.js";
import Project from "../models/Project.model.js";

const getDashboardStats = async (req, res) => {
  try {
    const userId = req.user._id;
    const totalProjects = await Project.countDocuments({ userId });
    if (totalProjects === 0) {
      return res
        .status(200)
        .json({
          message: "Dashboard stats fetched succesfully",
          totalProjects: 0,
        });
    }

    const projects = await Project.find({ userId });
    const projectIds = projects.map((project) => {
      return project._id;
    });
    const totalIssues = await Issue.countDocuments({
      projectId: { $in: projectIds },
    });
    if (totalIssues === 0) {
      return res
        .status(200)
        .json({
          message: "Dashboard stats fetched succesfully",
          totalIssues: 0,
        });
    }
    res
      .status(200)
      .json({
        message: "Dashboard stats fetched succesfully",
        totalIssues,
        totalProjects,
      });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching projects count", error: error.message });
  }
};

export { getDashboardStats };
