import Issue from "../models/Issue.model.js";
import Project from "../models/Project.model.js";



const createIssue = async (req, res) => {
    try{
        const {name, status, description, priority, projectId} = req.body;
        if(!name){
            return res.status(400).json({message: 'Issue name is required'});
        }
        const project = await Project.findOne({_id: projectId, userId: req.user._id });
        if(!project){
            return res.status(404).json({message: 'Project not found'});
        }
        
        const newIssue = new Issue({name, status, description, priority, projectId});
        const savedIssue = await newIssue.save();
        res.status(201).json({message: 'Issue created succesfully', savedIssue});
    }catch(error){
        res.status(500).json({message: 'Error creating issue', error: error.message});
    }
}

export {createIssue};