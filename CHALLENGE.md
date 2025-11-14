Task: Format a List of Names
Given:
An array containing hashes (objects) of names.

Goal:
Return a string formatted as a list of names separated by commas, except for the last two names, which should be separated by an ampersand (&).

Examples:
list([ {name: 'Bart'}, {name: 'Lisa'}, {name: 'Maggie'} ])
// returns 'Bart, Lisa & Maggie'

list([ {name: 'Bart'}, {name: 'Lisa'} ])
// returns 'Bart & Lisa'

list([ {name: 'Bart'} ])
// returns 'Bart'

list([])
// returns ''
