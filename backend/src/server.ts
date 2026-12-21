
import "dotenv/config";
import app from "./app.js";

const PORT = Number(process.env.PORT) || 3000;

app.listen(PORT, () => {
  console.log("--------------------------------");
  console.log(" HelpDesk Management API");
  console.log(` Server: http://localhost:${PORT}`);
  console.log(` Health: http://localhost:${PORT}/api/v1/health`);
  console.log("--------------------------------");
});
