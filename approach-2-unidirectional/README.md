# Approach 2: Unidirectional Relationship (Only One Model Stores IDs)

## Concept

In this approach, **ONLY ONE** model maintains the reference:

- Each Book stores its Author's ID
- Author does NOT store Book IDs
- To get an author's books, we use `Book.find({ author: authorId })`

## Pros

✅ Simpler to maintain - only update ONE side
✅ No risk of data inconsistency
✅ Less storage space
✅ Easier to add/remove relationships

## Cons

❌ Need to use `find()` query to get books by author (slightly slower)
❌ Requires an extra query operation

## When to Use

- **RECOMMENDED** for most many-to-one relationships
- When relationships change frequently
- When data consistency is important
- When you query primarily in one direction
