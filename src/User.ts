import type interfaces = require("./interfaces");

interface User {
  id: number;
  name: string;
  borrowedBooks: interfaces.Book[];
}