import mongoose from "mongoose";
import Author from "./models/Author.js";
import Book from "./models/Book.js";

// Connect to MongoDB
await mongoose.connect(
  process.env.MONGODB_URI || "mongodb://localhost:27017/unidirectional-demo"
);

console.log("=== APPROACH 2: UNIDIRECTIONAL ===\n");

// Clean up
await Author.deleteMany({});
await Book.deleteMany({});

// 1. Create an Author (no books array needed!)
const author = await Author.create({
  name: "J.K. Rowling",
  email: "jk@hogwarts.com",
});
console.log("✅ Created Author:", author.name);

// 2. Create Books with author reference (same as bidirectional)
const book1 = await Book.create({
  title: "Harry Potter and the Philosopher's Stone",
  isbn: "978-0439708180",
  publishedYear: 1997,
  author: author._id,
});

const book2 = await Book.create({
  title: "Harry Potter and the Chamber of Secrets",
  isbn: "978-0439064873",
  publishedYear: 1998,
  author: author._id,
});

const book3 = await Book.create({
  title: "Harry Potter and the Prisoner of Azkaban",
  isbn: "978-0439136365",
  publishedYear: 1999,
  author: author._id,
});

console.log("✅ Created 3 Books");
console.log("✅ NO need to update Author - relationship is automatic!\n");

// 3. Query: Get Author's Books using find()
const books = await Book.find({ author: author._id }).sort({
  publishedYear: 1,
});
console.log("📚 Books by", author.name + ":");
books.forEach((book) => {
  console.log(`   - ${book.title} (${book.publishedYear})`);
});

// 4. Alternative: Use virtual populate
const authorWithBooks = await Author.findById(author._id).populate("books");
console.log(
  `\n📚 Using virtual populate: ${authorWithBooks.books.length} books found`
);

// 5. Query: Get Book's Author (same as bidirectional)
const bookWithAuthor = await Book.findById(book1._id).populate("author");
console.log(
  `\n📖 "${bookWithAuthor.title}" written by: ${bookWithAuthor.author.name}`
);

// 6. Add another book - MUCH SIMPLER!
const book4 = await Book.create({
  title: "Harry Potter and the Goblet of Fire",
  isbn: "978-0439139595",
  publishedYear: 2000,
  author: author._id,
});
console.log("\n✅ Added new book - no need to update Author!");

// Verify: All books are automatically available
const allBooks = await Book.find({ author: author._id });
console.log(`✅ Total books: ${allBooks.length} (always consistent)`);

// 7. Delete a book - ALSO SIMPLER!
await Book.deleteOne({ _id: book4._id });
console.log("\n✅ Deleted a book - no need to update Author!");

const remainingBooks = await Book.find({ author: author._id });
console.log(`✅ Remaining books: ${remainingBooks.length} (always consistent)`);

console.log("\n💡 No risk of data inconsistency - only one source of truth!");

await mongoose.disconnect();
