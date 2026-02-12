# FSM – Modulo Three Exercise

This project implements a small reusable finite state machine (FSM) in TypeScript and uses it to solve the modulo-three problem for binary strings.

Instead of converting the input to a number and using `%`, the remainder is computed by modeling the logic as a state machine and processing the input one symbol at a time.

## Structure

```
src/
  fsm/        # generic FSM implementation
  examples/   # specific automata built using the FSM
tests/        # unit tests
```

- `fsm/` contains the reusable engine (`run`, validation, builder).
- `examples/` contains concrete machines like `modThree` and `parityOfOnes`.

The FSM engine is generic — you define states and transitions, and the engine handles execution.

The `parityOfOnes` example is included to show that the FSM is reusable beyond the modulo-three case.

---

## Running

Install dependencies:

```bash
npm install
```

Run tests:

```bash
npm test
```

---

## Notes

- The solution intentionally does not convert the binary string to a number.
- The modulo-three logic is implemented purely via state transitions.
- Basic structural validation is performed on automata definitions to prevent invalid configurations.
