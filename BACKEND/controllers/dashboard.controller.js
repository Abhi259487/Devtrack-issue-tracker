import Issue from "../models/Issue.model.js";
import Project from "../models/Project.model.js";

const getDashboardStats = async (req, res) => {
  try {
    const userId = req.user._id;


    const projects = await Project.find({ userId }).select('_id');
    const projectIds = projects.map((project) => {
      return project._id;
    });
    const totalProjects = projectIds.length;
      if (totalProjects === 0) {
      return res
        .status(200)
        .json({
          message: "Dashboard stats fetched succesfully",
          totalProjects: 0,
          totalIssues: 0
        });
    };
    const totalIssues = await Issue.countDocuments({
      projectId: { $in: projectIds },
    });

    const todoIssues = await Issue.countDocuments({projectId: {$in: projectIds}, status: 'Todo'}); 
    const inProgressIssues = await Issue.countDocuments({projectId: {$in: projectIds}, status: 'In Progress'}); 
    const completedIssues = await Issue.countDocuments({projectId: {$in: projectIds}, status: 'Completed'}); 


    const lowPriorityIssues = await Issue.countDocuments({projectId: {$in: projectIds}, priority: 'Low'});
    const mediumPriorityIssues = await Issue.countDocuments({projectId: {$in: projectIds}, priority: 'Medium'});
    const highPriorityIssues = await Issue.countDocuments({projectId: {$in: projectIds}, priority: 'High'});

       res
      .status(200)
      .json({
        message: "Dashboard stats fetched succesfully",
        totalIssues,
        totalProjects,
        todoIssues,
        inProgressIssues,
        completedIssues,
        lowPriorityIssues,
        mediumPriorityIssues,
        highPriorityIssues
      });

  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching projects count", error: error.message });
  }
};

export { getDashboardStats };
