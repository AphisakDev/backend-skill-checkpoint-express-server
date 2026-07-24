const isNonEmptyString = (val) => typeof val === "string" && val.trim().length > 0;

const isValidVote = (vote) => {
  if (vote === undefined || vote === null || typeof vote === "boolean") return false;
  const num = Number(vote);
  return !isNaN(num) && Number.isInteger(num) && (num === 1 || num === -1);
};

export const validateCreateQuestion = (req, res, next) => {
  const { title, description, category } = req.body || {};
  if (!isNonEmptyString(title) || !isNonEmptyString(description) || !isNonEmptyString(category)) {
    return res.status(400).json({ message: "Invalid request data." });
  }
  next();
};

export const validateSearchQuestions = (req, res, next) => {
  const { title, category } = req.query || {};
  const titleClean = isNonEmptyString(title) ? title.trim() : null;
  const categoryClean = isNonEmptyString(category) ? category.trim() : null;

  if (!titleClean && !categoryClean) {
    return res.status(400).json({ message: "Invalid search parameters." });
  }
  next();
};

export const validateVote = (req, res, next) => {
  const { vote } = req.body || {};
  if (!isValidVote(vote)) {
    return res.status(400).json({ message: "Invalid vote value." });
  }
  next();
};
