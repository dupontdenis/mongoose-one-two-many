import mongoose from "mongoose";

const authorSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    // UNIDIRECTIONAL: No books array here!
    // We find books using: Book.find({ author: authorId })
  },
  {
    timestamps: true,
  }
);

// Optional: Add a virtual property for convenience
authorSchema.virtual("books", {
  ref: "Book",
  localField: "_id",
  foreignField: "author",
});

// Make sure virtuals are included when converting to JSON
authorSchema.set("toJSON", { virtuals: true });
authorSchema.set("toObject", { virtuals: true });

export default mongoose.model("Author", authorSchema);
