import { Router } from 'express';
import { GitHubController } from '../controllers/githubController';
import { ResumeController } from '../controllers/resumeController';
import { LeetCodeController } from '../controllers/leetcodeController';
import { CodeforcesController } from '../controllers/codeforcesController';
import { LinkedInController } from '../controllers/linkedinController';
import { SkillsController } from '../controllers/skillsController';
import { GitHubService } from '../services/github/githubService';
import { ResumeService } from '../services/resume/resumeService';
import { LeetCodeService } from '../services/leetcode/leetcodeService';
import { CodeforcesService } from '../services/codeforces/codeforcesService';
import { LinkedInService } from '../services/linkedin/linkedinService';
import { GroqService } from '../services/groq/groqService';
import { SkillExtractionService } from '../services/skills/skillExtractionService';
import { validateBody } from '../middlewares/validation';
import { z } from 'zod';

const router = Router();

const githubController = new GitHubController(new GitHubService());
const resumeController = new ResumeController(new ResumeService());
const leetcodeController = new LeetCodeController(new LeetCodeService());
const codeforcesController = new CodeforcesController(new CodeforcesService());
const linkedinController = new LinkedInController(new LinkedInService());
const skillsController = new SkillsController(new SkillExtractionService(), new GroqService());

const githubSchema = z.object({ username: z.string().min(1) });
const linkedinSchema = z.object({ summary: z.string().min(1) });
const skillsSchema = z.object({
  userId: z.string().min(1),
  payload: z.record(z.any())
});

router.post('/api/github/fetch', validateBody(githubSchema), githubController.fetch);
router.post('/api/resume/upload', resumeController.uploadFile, resumeController.upload);
router.post('/api/leetcode/fetch', leetcodeController.fetch);
router.post('/api/codeforces/fetch', codeforcesController.fetch);
router.post('/api/linkedin/submit', validateBody(linkedinSchema), linkedinController.submit);
router.post('/api/skills/extract', validateBody(skillsSchema), skillsController.extract);
router.get('/api/skills/:userId', skillsController.getByUserId);

export default router;
