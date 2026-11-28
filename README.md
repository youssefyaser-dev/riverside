# Riverside

Pick your two cards and the board, and see how often you win against random hands. The best five of seven cards is named as you build the board.

![Riverside](docs/screenshots/table.png)

## How it works
`src/poker.js` scores a five card hand as a category plus tie-break ranks, handles the ace-low wheel, and picks the best five from seven by checking all 21 combinations. Equity deals the rest of the board and the opponents' cards from a seeded shuffle, so a given seed repeats the same result.

## Tests
All nine categories, wheel and royal edges, kickers, full house order, combinations, best of seven, a known equity range for pocket aces, determinism and a made hand on the river.

## Run
```
npm test
npm start   # http://localhost:8816
```
