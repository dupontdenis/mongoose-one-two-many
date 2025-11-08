# Approach 1: Bidirectional Relationship (Both Models Store IDs)

## Concept

In this approach, **BOTH** models maintain references to each other:

- Each Book stores its Author's ID
- Each Author stores an array of their Book IDs

## Pros

✅ Fast queries in both directions (no need for `find()`)
✅ Can get author from book OR books from author directly

## Cons

❌ More complex to maintain - need to update BOTH models when adding/removing relationships
❌ Risk of data inconsistency if one side isn't updated
❌ More storage space (IDs stored twice)

## When to Use

- When you frequently query in both directions
- When performance is critical
- When the relationship doesn't change often
