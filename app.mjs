import express from "express";
import cors from "cors";
import "dotenv/config";
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./docs/swagger.mjs";
import questionRouter from "./routes/question.routes.mjs";
import answerRouter from "./routes/answer.routes.mjs";

const app = express();
const port = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// Swagger API Documentation route
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.get("/test", (req, res) => {
  return res.json("Server API is working 🚀");
});

app.use("/questions", questionRouter);
app.use("/answers", answerRouter);

app.listen(port, () => {
  console.log(`Server is running at port ${port}`);
  console.log(`Swagger API Documentation available at http://localhost:${port}/api-docs`);
});
