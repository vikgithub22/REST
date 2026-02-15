import express from "express";

const router = express.Router();
import { v4 as uuidv4 } from "uuid";

const users = [
  //   { firstName: "John", lastName: "Doe", age: 25 },
  //   { firstName: "Jane", lastName: "Smith", age: 30 },
];

router.get("/", (req, res) => {
  console.log(users);
  res.send(users);
});

router.post("/", (req, res) => {
  const user = req.body;
  const userWithId = { ...user, id: uuidv4() };
  users.push(userWithId);
  res.send(
    `User ${user.firstName} added successfully!  Current users: ${JSON.stringify(users)}`,
  );
});

router.get("/:id", (req, res) => {
  const { id } = req.params;
  const foundUser = users.find((user) => user.id === id);
  res.send(foundUser);
});

router.delete("/:id", (req, res) => {
  const { id } = req.params;
  const foundUser = users.find((user) => user.id === id);
  if (foundUser) {
    users.splice(users.indexOf(foundUser), 1);
    res.send(
      `User with id ${id} deleted successfully! Current users: ${JSON.stringify(users)}`,
    );
  } else {
    res.send(`User with id ${id} not found.`);
  }
});
router.patch("/:id", (req, res) => {
  const { id } = req.params;
  const { firstName, lastName, age } = req.body;
  const foundUser = users.find((user) => user.id === id);
    if (foundUser) {
        if (firstName) foundUser.firstName = firstName;
        if (lastName) foundUser.lastName = lastName;
        if (age) foundUser.age = age;
        res.send(
            `User with id ${id} updated successfully! Current users: ${JSON.stringify(users)}`,
        );
    } else {
        res.send(`User with id ${id} not found.`);
    }
});

export default router;
