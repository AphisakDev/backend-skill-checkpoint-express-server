import connectionPool from "../utils/db.mjs";

export const handleCreateAnswer = async (req, res) => {
  try {
    const { questionId } = req.params;
    const { content } = req.body;

    const parsedQuestionId = parseInt(questionId, 10);
    if (isNaN(parsedQuestionId)) {
      return res.status(404).json({ message: "Question not found." });
    }

    const checkQuestionExistsQuery = `SELECT id FROM questions WHERE id = $1;`;
    const existingQuestionResult = await connectionPool.query(checkQuestionExistsQuery, [parsedQuestionId]);
    if (existingQuestionResult.rows.length === 0) {
      return res.status(404).json({ message: "Question not found." });
    }

    const insertAnswerQuery = `
      INSERT INTO answers (question_id, content)
      VALUES ($1, $2);
    `;
    await connectionPool.query(insertAnswerQuery, [parsedQuestionId, content.trim()]);

    return res.status(201).json({ message: "Answer created successfully." });
  } catch (error) {
    return res.status(500).json({ message: "Unable to create answers." });
  }
};

export const handleGetAnswers = async (req, res) => {
  try {
    const { questionId } = req.params;
    const parsedQuestionId = parseInt(questionId, 10);
    if (isNaN(parsedQuestionId)) {
      return res.status(404).json({ message: "Question not found." });
    }

    const checkQuestionExistsQuery = `SELECT id FROM questions WHERE id = $1;`;
    const existingQuestionResult = await connectionPool.query(checkQuestionExistsQuery, [parsedQuestionId]);
    if (existingQuestionResult.rows.length === 0) {
      return res.status(404).json({ message: "Question not found." });
    }

    const fetchAnswersByQuestionIdQuery = `
      SELECT id, question_id, content, vote_count, created_at, updated_at
      FROM answers
      WHERE question_id = $1
      ORDER BY created_at ASC;
    `;
    const queryResult = await connectionPool.query(fetchAnswersByQuestionIdQuery, [parsedQuestionId]);

    return res.status(200).json({ data: queryResult.rows });
  } catch (error) {
    return res.status(500).json({ message: "Unable to fetch answers." });
  }
};

export const handleDeleteAnswers = async (req, res) => {
  try {
    const { questionId } = req.params;
    const parsedQuestionId = parseInt(questionId, 10);
    if (isNaN(parsedQuestionId)) {
      return res.status(404).json({ message: "Question not found." });
    }

    const checkQuestionExistsQuery = `SELECT id FROM questions WHERE id = $1;`;
    const existingQuestionResult = await connectionPool.query(checkQuestionExistsQuery, [parsedQuestionId]);
    if (existingQuestionResult.rows.length === 0) {
      return res.status(404).json({ message: "Question not found." });
    }

    const deleteAllAnswersQuery = `DELETE FROM answers WHERE question_id = $1;`;
    await connectionPool.query(deleteAllAnswersQuery, [parsedQuestionId]);

    return res
      .status(200)
      .json({ message: "All answers for the question have been deleted successfully." });
  } catch (error) {
    return res.status(500).json({ message: "Unable to delete answers." });
  }
};

export const handleVoteAnswer = async (req, res) => {
  try {
    const { answerId } = req.params;
    const { vote } = req.body;

    const parsedAnswerId = parseInt(answerId, 10);
    if (isNaN(parsedAnswerId)) {
      return res.status(404).json({ message: "Answer not found." });
    }

    const checkAnswerExistsQuery = `SELECT id FROM answers WHERE id = $1;`;
    const existingAnswerResult = await connectionPool.query(checkAnswerExistsQuery, [parsedAnswerId]);
    if (existingAnswerResult.rows.length === 0) {
      return res.status(404).json({ message: "Answer not found." });
    }

    const voteAnswerQuery = `
      UPDATE answers
      SET vote_count = vote_count + $1, updated_at = CURRENT_TIMESTAMP
      WHERE id = $2;
    `;
    await connectionPool.query(voteAnswerQuery, [Number(vote), parsedAnswerId]);

    return res
      .status(200)
      .json({ message: "Vote on the answer has been recorded successfully." });
  } catch (error) {
    return res.status(500).json({ message: "Unable to vote answer." });
  }
};
