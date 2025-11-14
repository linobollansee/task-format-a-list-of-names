# Task: Format a List of Names

## Challenge Description

This solution formats an array of name objects into a human-readable string with proper comma and ampersand separation.

## Requirements

- Node.js (version 12 or higher)

## How to Run

Navigate to the project folder and run:

```bash
node solution.js
```

## Expected Output

When you run the solution, you should see the following output:

```
Bart, Lisa, Maggie & Homer
Bart, Lisa & Maggie
Bart & Lisa
Bart

```

## Solution Logic

The function handles four cases:

1. **Empty array**: Returns an empty string
2. **Single name**: Returns just that name
3. **Two names**: Joins them with `&`
4. **Three or more names**: Joins all but the last with commas, then adds `&` before the last name

## Code Structure

The `solution.js` file contains:

- The `list()` function implementation with bilingual comments (English/German)
- Test cases demonstrating all scenarios from the challenge
