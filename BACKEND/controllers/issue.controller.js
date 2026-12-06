import Issue from "../models/Issue.model.js";
import Project from "../models/Project.model.js";

const createIssue = async (req, res) => {
  try {
    const { name, status, description, priority, projectId } = req.body;
    if (!name) {
      return res.status(400).json({ message: "Issue name is required" });
    }
    const project = await Project.findOne({
      _id: projectId,
      userId: req.user._id,
    });
    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    const newIssue = new Issue({
      name,
      status,
      description,
      priority,
      projectId,
    });
    const savedIssue = await newIssue.save();
    res.status(201).json({ message: "Issue created succesfully", savedIssue });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error creating issue", error: error.message });
  }
};


const getAllIssues = async (req, res) => {
  try {
    const userId = req.user._id;
    const { search, status, priority, projectId } = req.query;
    const searchTerm = search?.trim();

    let projectIds = [];


    if (projectId) {
      const project = await Project.findOne({
        _id: projectId,
        userId
      });

      if (!project) {
        return res.status(404).json({
          message: "Project not found"
        });
      }

      projectIds = [project._id];
    } else {

      const projects = await Project.find({ userId });

      if (projects.length === 0) {
        return res.status(200).json({
          message: "No project found",
          issues: []
        });
      }

      projectIds = projects.map((project) => project._id);
    }


    const issues = await Issue.find({
      projectId: { $in: projectIds }
    });

    if (issues.length === 0) {
      return res.status(200).json({
        message: "No issues yet",
        issues: []
      });
    }


    const filteredIssues = issues
      .filter((issue) => {
        return !searchTerm ||
          issue.name.toLowerCase().includes(searchTerm.toLowerCase());
      })
      .filter((issue) => {
        return !status || status === "None" || issue.status === status;
      })
      .filter((issue) => {
        return !priority || priority === "None" || issue.priority === priority;
      });

    res.status(200).json({
      message: "Issues fetched successfully",
      issues: filteredIssues
    });

  } catch (error) {
    res.status(500).json({
      message: "Error fetching issues",
      error: error.message
    });
  }
};


const getIssueById = async (req, res) => {
  try {
    const { issueId } = req.params;

    const issue = await Issue.findById(issueId);

    if (!issue) {
      return res.status(404).json({ message: "Issue not found" });
    }

    const project = await Project.findById(issue.projectId);

    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    if (!project.userId.equals(req.user._id)) {
      return res.status(403).json({ message: "Access denied" });
    }

    res.status(200).json({
      message: "Issue fetched successfully",
      issue
    });

  } catch (error) {
    res.status(500).json({
      message: "Error fetching issue",
      error: error.message
    });
  }
};

const getIssuesByProjectId = async (req, res) => {
     try{
      const {projectId} = req.params;
      const project = await Project.findById(projectId);
      if(!project){
        return res.status(404).json({message: 'No project found'});
      }
      if(!project.userId.equals(req.user._id)){
        return res.status(403).json({message: 'You are unauthorized'});
      }
      const issues = await Issue.find({projectId: projectId});
      if(issues.length === 0){
        return res.status(200).json({message: 'No issues yet', issues: []});
      }
      res.status(200).json({message: 'Issues fetched succesfully', issues});
     }
     catch(error){
      res.status(500).json({message: 'Error fetching issues', error: error.message});
     }
    }

const updateIssue = async (req, res) => {
  try {
    const { issueId } = req.params;
    const { name, description, status, priority } = req.body;
    const issue = await Issue.findById(issueId);
    if (!issue) {
      return res.status(404).json({ message: "Issue not found" });
    }
    const project = await Project.findById(issue.projectId);
    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }
    if (!project.userId.equals(req.user._id)) {
      return res.status(403).json({ message: "User mismatched" });
    }
    const updatedIssue = await Issue.findOneAndUpdate(
      { _id: issueId },
      { name, description, status, priority },
      { returnDocument: "after", runValidators: true },
    );
    if (!updatedIssue) {
      return res.status(404).json({ message: "No issue found" });
    }
    res
      .status(200)
      .json({ message: "Issue updated succesfully", updatedIssue });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error updating issue", error: error.message });
  }
};

const deleteIssue = async (req, res) => {
  try {
    const { issueId } = req.params;
    const issue = await Issue.findById(issueId);
    if (!issue) {
      return res.status(404).json({ message: "Issue not found" });
    }
    const project = await Project.findById(issue.projectId);
    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }
    if (!project.userId.equals(req.user._id)) {
      return res.status(403).json({ message: "User mismatched" });
    }
    const dltIssue = await Issue.findOneAndDelete({ _id: issueId });
    if (!dltIssue) {
      return res.status(404).json({ message: "No issue found" });
    }
    res.status(200).json({ message: "Issue deleted succesfully", dltIssue });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error deleting issue", error: error.message });
  }
};

export { createIssue, getAllIssues, getIssueById, updateIssue, deleteIssue, getIssuesByProjectId };
