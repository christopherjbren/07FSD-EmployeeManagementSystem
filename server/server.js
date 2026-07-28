import app from "./app.js";

const port = Number(process.env.PORT) || 5000;

app.listen(port, () => {
  console.log(`EMS server running at http://localhost:${port}`);
  console.log(
    `EJS report available at http://localhost:${port}/reports/employees`
  );
});