import swaggerJsdoc from "swagger-jsdoc";

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Q&A System REST API Documentation",
      version: "1.0.0",
      description:
        "REST API documentation for Questions & Answers system featuring voting mechanics (+1 for Agree, -1 for Disagree).",
    },
    servers: [
      {
        url: "http://localhost:4000",
        description: "Local Development Server",
      },
    ],
    components: {
      schemas: {
        Question: {
          type: "object",
          properties: {
            id: { type: "integer", example: 1 },
            title: { type: "string", example: "What is Express.js?" },
            description: {
              type: "string",
              example: "Explain Express.js web framework in Node.js",
            },
            category: { type: "string", example: "Software" },
            vote_count: { type: "integer", example: 5 },
            created_at: { type: "string", format: "date-time" },
            updated_at: { type: "string", format: "date-time" },
          },
        },
        Answer: {
          type: "object",
          properties: {
            id: { type: "integer", example: 1 },
            question_id: { type: "integer", example: 1 },
            content: {
              type: "string",
              example: "Express.js is a minimal and flexible Node.js web application framework.",
            },
            vote_count: { type: "integer", example: -2 },
            created_at: { type: "string", format: "date-time" },
            updated_at: { type: "string", format: "date-time" },
          },
        },
        MessageResponse: {
          type: "object",
          properties: {
            message: { type: "string", example: "Operation message description." },
          },
        },
      },
    },
  },
  apis: [],
};

const swaggerSpec = swaggerJsdoc({
  ...options,
  definition: {
    ...options.definition,
    paths: {
      "/questions": {
        post: {
          summary: "Create a new question",
          tags: ["Questions"],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["title", "description", "category"],
                  properties: {
                    title: { type: "string", example: "What is Express.js?" },
                    description: { type: "string", example: "Can someone explain Express?" },
                    category: { type: "string", example: "Software" },
                  },
                },
              },
            },
          },
          responses: {
            201: { description: "Question created successfully." },
            400: { description: "Invalid request data." },
            500: { description: "Unable to create question." },
          },
        },
        get: {
          summary: "Get all questions",
          tags: ["Questions"],
          responses: {
            200: { description: "List of all questions fetched successfully." },
            500: { description: "Unable to fetch questions." },
          },
        },
      },
      "/questions/search": {
        get: {
          summary: "Search questions by title or category",
          tags: ["Questions"],
          parameters: [
            { in: "query", name: "title", schema: { type: "string" }, description: "Filter by title" },
            { in: "query", name: "category", schema: { type: "string" }, description: "Filter by category" },
          ],
          responses: {
            200: { description: "Matching questions returned." },
            400: { description: "Invalid search parameters." },
            500: { description: "Unable to fetch a question." },
          },
        },
      },
      "/questions/{questionId}": {
        get: {
          summary: "Get question by ID",
          tags: ["Questions"],
          parameters: [
            { in: "path", name: "questionId", required: true, schema: { type: "integer" } },
          ],
          responses: {
            200: { description: "Question details returned." },
            404: { description: "Question not found." },
            500: { description: "Unable to fetch questions." },
          },
        },
        put: {
          summary: "Update question by ID",
          tags: ["Questions"],
          parameters: [
            { in: "path", name: "questionId", required: true, schema: { type: "integer" } },
          ],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["title", "description", "category"],
                  properties: {
                    title: { type: "string" },
                    description: { type: "string" },
                    category: { type: "string" },
                  },
                },
              },
            },
          },
          responses: {
            200: { description: "Question updated successfully." },
            400: { description: "Invalid request data." },
            404: { description: "Question not found." },
            500: { description: "Unable to fetch questions." },
          },
        },
        delete: {
          summary: "Delete question by ID",
          tags: ["Questions"],
          parameters: [
            { in: "path", name: "questionId", required: true, schema: { type: "integer" } },
          ],
          responses: {
            200: { description: "Question post has been deleted successfully." },
            404: { description: "Question not found." },
            500: { description: "Unable to delete question." },
          },
        },
      },
      "/questions/{questionId}/vote": {
        post: {
          summary: "Vote on a question (Agree: +1, Disagree: -1)",
          tags: ["Questions"],
          parameters: [
            { in: "path", name: "questionId", required: true, schema: { type: "integer" } },
          ],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["vote"],
                  properties: {
                    vote: { type: "integer", enum: [1, -1], example: 1, description: "1 for Agree (+1), -1 for Disagree (-1)" },
                  },
                },
              },
            },
          },
          responses: {
            200: { description: "Vote on the question has been recorded successfully." },
            400: { description: "Invalid vote value." },
            404: { description: "Question not found." },
            500: { description: "Unable to vote question." },
          },
        },
      },
      "/questions/{questionId}/answers": {
        post: {
          summary: "Create an answer for a question (max 300 characters)",
          tags: ["Answers"],
          parameters: [
            { in: "path", name: "questionId", required: true, schema: { type: "integer" } },
          ],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["content"],
                  properties: {
                    content: { type: "string", maxLength: 300, example: "Express is a fast, unopinionated web framework for Node.js." },
                  },
                },
              },
            },
          },
          responses: {
            201: { description: "Answer created successfully." },
            400: { description: "Invalid request data." },
            404: { description: "Question not found." },
            500: { description: "Unable to create answers." },
          },
        },
        get: {
          summary: "Get all answers for a question",
          tags: ["Answers"],
          parameters: [
            { in: "path", name: "questionId", required: true, schema: { type: "integer" } },
          ],
          responses: {
            200: { description: "Answers list returned." },
            404: { description: "Question not found." },
            500: { description: "Unable to fetch answers." },
          },
        },
        delete: {
          summary: "Delete all answers for a question",
          tags: ["Answers"],
          parameters: [
            { in: "path", name: "questionId", required: true, schema: { type: "integer" } },
          ],
          responses: {
            200: { description: "All answers for the question have been deleted successfully." },
            404: { description: "Question not found." },
            500: { description: "Unable to delete answers." },
          },
        },
      },
      "/answers/{answerId}/vote": {
        post: {
          summary: "Vote on an answer (Agree: +1, Disagree: -1)",
          tags: ["Answers"],
          parameters: [
            { in: "path", name: "answerId", required: true, schema: { type: "integer" } },
          ],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["vote"],
                  properties: {
                    vote: { type: "integer", enum: [1, -1], example: -1, description: "1 for Agree (+1), -1 for Disagree (-1)" },
                  },
                },
              },
            },
          },
          responses: {
            200: { description: "Vote on the answer has been recorded successfully." },
            400: { description: "Invalid vote value." },
            404: { description: "Answer not found." },
            500: { description: "Unable to vote answer." },
          },
        },
      },
    },
  },
});

export default swaggerSpec;
