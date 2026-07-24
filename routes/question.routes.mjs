import { Router } from "express";
import {
  handleCreateQuestion,
  handleGetAllQuestions,
  handleSearchQuestions,
  handleGetQuestionById,
  handleUpdateQuestion,
  handleDeleteQuestion,
  handleVoteQuestion,
} from "../controllers/question.controller.mjs";
import {
  handleCreateAnswer,
  handleGetAnswers,
  handleDeleteAnswers,
} from "../controllers/answer.controller.mjs";
import {
  validateCreateQuestion,
  validateSearchQuestions,
  validateVote,
} from "../middlewares/question.middleware.mjs";
import { validateCreateAnswer } from "../middlewares/answer.middleware.mjs";

const questionRouter = Router();

// Search route must be defined before /:questionId to avoid route collision
questionRouter.get("/search", validateSearchQuestions, handleSearchQuestions);

questionRouter.post("/", validateCreateQuestion, handleCreateQuestion);
questionRouter.get("/", handleGetAllQuestions);

questionRouter.get("/:questionId", handleGetQuestionById);
questionRouter.put("/:questionId", validateCreateQuestion, handleUpdateQuestion);
questionRouter.delete("/:questionId", handleDeleteQuestion);

questionRouter.post("/:questionId/answers", validateCreateAnswer, handleCreateAnswer);
questionRouter.get("/:questionId/answers", handleGetAnswers);
questionRouter.delete("/:questionId/answers", handleDeleteAnswers);

questionRouter.post("/:questionId/vote", validateVote, handleVoteQuestion);

export default questionRouter;
