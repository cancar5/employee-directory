import { getEmployees, getEmployee, getRandom } from "./db/employees.js";

//"import express from express"
import express from "express";

const app = express();
const PORT = 3000;

//sends string
app.get("/", (request, response) => {
  response.send("Hello employees!");
});

//GET ALL
app.get("/employees", (request, response) => {
  const employees = getEmployees();
  response.send(employees);
});

//GET RANDOM
app.get("/employees/random", (request, response) => {
  const employee = getRandom();
  response.send(employee);
});

app.get("/employees/:id", (request, response) => {
  const { id } = request.params;
  const employee = getEmployee(Number(id));
  if (!employee) {
    return response.status(404).send(`Employee with id ${id} was not found.`);
  }
  response.send(employee);
});

app.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
});

export default app;
