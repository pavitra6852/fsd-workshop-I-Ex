# Experiment 1: Node.js Event-Driven Programming and Event Loop

- **Course:** FSD Workshop-I (`25VA351`) — B.Tech ECE, Sem III (2026–27)
- **Course Outcome:** CO1 | **Knowledge Level:** K2
- **Manual Reference:** Pages 10–11

## Problem Statement
Create a custom `EventEmitter` that triggers `"greet"` or `"exit"`, simulate DOM-like event handling in Node.js using the `events` module, and visualize the event loop using `setTimeout()`, `setImmediate()`, and `process.nextTick()`.

## Files
- `package.json` — initialized with `npm init -y` (CommonJS, no extra dependencies)
- `event-demo.js` — demonstrates custom events, simulated button click listeners, and event loop order

## How to Run
```bash
cd exp-1
node event-demo.js
```
You can also run:
```bash
npm start
```

## Sample Output
```text
Hello, Student!
Exit event received with code 0.
Listener 1: button clicked
Listener 2: update interface
1. Synchronous start
5. Synchronous end
2. process.nextTick callback
3. setTimeout callback
4. setImmediate callback
```

## Note on Event Loop Order
- Synchronous statements (`1. Synchronous start` and `5. Synchronous end`) always run first.
- `process.nextTick()` callbacks run next, before the event loop moves to timer or check phases.
- When scheduled from the main module (outside an I/O cycle), the relative order of `setTimeout(..., 0)` and `setImmediate()` is **not guaranteed** — it depends on process startup performance and system timer timing, so lines 3 and 4 may swap on different runs.

## Verification Checklist
- [ ] Emits `"greet"` and `"exit"` with sample arguments
- [ ] Simulates button `"click"` with two listeners
- [ ] Demonstrates sync, `process.nextTick()`, `setTimeout(0)`, and `setImmediate()` order
- [ ] Run multiple times with `node event-demo.js` and capture screenshot

## Push to GitHub
```bash
git add exp-1
git commit -m "Add Experiment 1: Node.js EventEmitter and Event Loop"
git push
```
