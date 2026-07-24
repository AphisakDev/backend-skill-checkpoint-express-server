import connectionPool from "../utils/db.mjs";

export const handleCreateQuestion = async (req, res) => {
  try {
    const { title, description, category } = req.body;
    const insertQuestionQuery = `
      INSERT INTO questions (title, description, category)
      VALUES ($1, $2, $3);
    `;
    await connectionPool.query(insertQuestionQuery, [
      title.trim(),
      description.trim(),
      category.trim(),
    ]);

    return res.status(201).json({ message: "Question created successfully." });
  } catch (error) {
    return res.status(500).json({ message: "Unable to create question." });
  }
};

export const handleGetAllQuestions = async (req, res) => {
  try {
    const fetchAllQuestionsQuery = `
      SELECT id, title, description, category, vote_count, created_at, updated_at
      FROM questions
      ORDER BY created_at DESC;
    `;
    const queryResult = await connectionPool.query(fetchAllQuestionsQuery);

    return res.status(200).json({ data: queryResult.rows });
  } catch (error) {
    return res.status(500).json({ message: "Unable to fetch questions." });
  }
};

export const handleSearchQuestions = async (req, res) => {
  try {
    const { title, category } = req.query || {};
    const searchTitle = typeof title === "string" && title.trim() ? title.trim() : null;
    const searchCategory = typeof category === "string" && category.trim() ? category.trim() : null;

    let searchQuestionsQuery = `
      SELECT id, title, description, category, vote_count, created_at, updated_at
      FROM questions
      WHERE 1=1
    `;
    const queryParameters = [];

    if (searchTitle) {
      queryParameters.push(`%${searchTitle}%`);
      searchQuestionsQuery += ` AND title ILIKE $${queryParameters.length}`;
    }

    if (searchCategory) {
      queryParameters.push(`%${searchCategory}%`);
      searchQuestionsQuery += ` AND category ILIKE $${queryParameters.length}`;
    }

    searchQuestionsQuery += ` ORDER BY created_at DESC;`;

    const queryResult = await connectionPool.query(searchQuestionsQuery, queryParameters);
    return res.status(200).json({ data: queryResult.rows });
  } catch (error) {
    return res.status(500).json({ message: "Unable to fetch a question." });
  }
};

export const handleGetQuestionById = async (req, res) => {
  try {
    const { questionId } = req.params;
    const parsedQuestionId = parseInt(questionId, 10);
    if (isNaN(parsedQuestionId)) {
      return res.status(404).json({ message: "Question not found." });
    }

    const fetchQuestionByIdQuery = `
      SELECT id, title, description, category, vote_count, created_at, updated_at
      FROM questions
      WHERE id = $1;
    `;
    const queryResult = await connectionPool.query(fetchQuestionByIdQuery, [parsedQuestionId]);

    if (queryResult.rows.length === 0) {
      return res.status(404).json({ message: "Question not found." });
    }

    return res.status(200).json({ data: queryResult.rows[0] });
  } catch (error) {
    return res.status(500).json({ message: "Unable to fetch questions." });
  }
};

export const handleUpdateQuestion = async (req, res) => {
  try {
    const { questionId } = req.params;
    const parsedQuestionId = parseInt(questionId, 10);
    if (isNaN(parsedQuestionId)) {
      return res.status(404).json({ message: "Question not found." });
    }

    const { title, description, category } = req.body;

    const checkQuestionExistsQuery = `SELECT id FROM questions WHERE id = $1;`;
    const existingQuestionResult = await connectionPool.query(checkQuestionExistsQuery, [parsedQuestionId]);
    if (existingQuestionResult.rows.length === 0) {
      return res.status(404).json({ message: "Question not found." });
    }

    const updateQuestionQuery = `
      UPDATE questions
      SET title = $1, description = $2, category = $3, updated_at = CURRENT_TIMESTAMP
      WHERE id = $4;
    `;
    await connectionPool.query(updateQuestionQuery, [
      title.trim(),
      description.trim(),
      category.trim(),
      parsedQuestionId,
    ]);

    return res.status(200).json({ message: "Question updated successfully." });
  } catch (error) {
    return res.status(500).json({ message: "Unable to fetch questions." });
  }
};

export const handleDeleteQuestion = async (req, res) => {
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

    const deleteQuestionQuery = `DELETE FROM questions WHERE id = $1;`;
    await connectionPool.query(deleteQuestionQuery, [parsedQuestionId]);

    return res.status(200).json({ message: "Question post has been deleted successfully." });
  } catch (error) {
    return res.status(500).json({ message: "Unable to delete question." });
  }
};

export const handleVoteQuestion = async (req, res) => {
  try {
    const { questionId } = req.params;
    const { vote } = req.body;

    const parsedQuestionId = parseInt(questionId, 10);
    if (isNaN(parsedQuestionId)) {
      return res.status(404).json({ message: "Question not found." });
    }

    const checkQuestionExistsQuery = `SELECT id FROM questions WHERE id = $1;`;
    const existingQuestionResult = await connectionPool.query(checkQuestionExistsQuery, [parsedQuestionId]);
    if (existingQuestionResult.rows.length === 0) {
      return res.status(404).json({ message: "Question not found." });
    }

    const voteQuestionQuery = `
      UPDATE questions
      SET vote_count = vote_count + $1, updated_at = CURRENT_TIMESTAMP
      WHERE id = $2;
    `;
    await connectionPool.query(voteQuestionQuery, [Number(vote), parsedQuestionId]);

    return res.status(200).json({ message: "Vote on the question has been recorded successfully." });
  } catch (error) {
    return res.status(500).json({ message: "Unable to vote question." });
  }
};
