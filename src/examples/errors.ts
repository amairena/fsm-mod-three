export class InvalidBinaryInputError extends Error {
  override name = "InvalidBinaryInputError";

  constructor(
    message = "Invalid input: expected only '0' and '1' characters.",
  ) {
    super(message);
  }
}
