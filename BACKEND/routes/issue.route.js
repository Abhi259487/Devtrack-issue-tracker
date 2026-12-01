import express from 'express';
import { createIssue, deleteIssue, getAllIssues, getIssueById, getIssuesByProjectId, updateIssue } from '../controllers/issue.controller.js';
import authMiddleware from '../middleware/auth.middleware.js';


const router = express.Router();


router.post("/", authMiddleware, createIssue);
router.get("/", authMiddleware, getAllIssues);
router.get("/:projectId", authMiddleware, getIssuesByProjectId);
router.get("/:issueId", authMiddleware, getIssueById);
router.put("/:issueId", authMiddleware, updateIssue);
router.delete("/:issueId", authMiddleware, deleteIssue);


export default router;