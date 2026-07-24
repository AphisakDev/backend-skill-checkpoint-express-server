import { Router } from "express";
import { handleVoteAnswer } from "../controllers/answer.controller.mjs";
import { validateVote } from "../middlewares/question.middleware.mjs";

const answerRouter = Router();

answerRouter.post("/:answerId/vote", validateVote, handleVoteAnswer);

export default answerRouter;
