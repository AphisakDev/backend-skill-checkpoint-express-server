const isNonEmptyString = (val) => typeof val === "string" && val.trim().length > 0;

export const validateCreateAnswer = (req, res, next) => {
  const { content } = req.body || {};
  if (!isNonEmptyString(content) || content.trim().length > 300) {
    return res.status(400).json({ message: "Invalid request data." });
  }
  next();
};
