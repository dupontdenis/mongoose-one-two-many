import mongoose from "mongoose";
import Author from "./models/Author.js";
import Book from "./models/Book.js";

// Connect to MongoDB
await mongoose.connect(
  process.env.MONGODB_URI || "mongodb://localhost:27017/bidirectional-demo"
);

console.log("=== APPROACH 1: BIDIRECTIONAL ===\n");

// Clean up
await Author.deleteMany({});
await Book.deleteMany({});

// 1. Create an Author
const author = await Author.create({
  name: "J.K. Rowling",
  email: "jk@hogwarts.com",
  books: [], // Start with empty array
});
console.log("✅ Created Author:", author.name);

// 2. Create Books with author reference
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

console.log("✅ Created Books:", book1.title, "&", book2.title);

// 3. IMPORTANT: Update Author with book IDs (BOTH SIDES!)
author.books.push(book1._id, book2._id);
await author.save();
console.log("✅ Updated Author with Book IDs\n");

// 4. Query: Get Author's Books (Direct - No find needed!)
const authorWithBooks = await Author.findById(author._id).populate("books");
console.log("📚 Books by", authorWithBooks.name + ":");
authorWithBooks.books.forEach((book) => {
  console.log(`   - ${book.title} (${book.publishedYear})`);
});

// 5. Query: Get Book's Author (Direct - No find needed!)
const bookWithAuthor = await Book.findById(book1._id).populate("author");
console.log(
  `\n📖 "${bookWithAuthor.title}" written by: ${bookWithAuthor.author.name}`
);

// 6. CAVEAT: If we add a book but forget to update author...
const book3 = await Book.create({
  title: "Harry Potter and the Prisoner of Azkaban",
  isbn: "978-0439136365",
  publishedYear: 1999,
  author: author._id,
});
console.log("\n⚠️  Added new book but FORGOT to update author.books array!");

// Now author.books is INCOMPLETE (data inconsistency!)
const inconsistentAuthor = await Author.findById(author._id).populate("books");
console.log(
  `❌ Author shows ${inconsistentAuthor.books.length} books (should be 3)`
);

// But we can still find all books by querying Book collection
const allBooksByAuthor = await Book.find({ author: author._id });
console.log(
  `✅ Book collection shows ${allBooksByAuthor.length} books (correct)`
);

console.log(
  "\n💡 This demonstrates the risk of data inconsistency with bidirectional approach!"
);

await mongoose.disconnect();
