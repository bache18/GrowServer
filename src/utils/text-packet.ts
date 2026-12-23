/** Decodes only the valid text prefix, excluding the client's unwritten trailing byte and corrupt data. */
export function decodeTextPacket(data: Uint8Array): string {
  // the client allocates one byte past the text and never writes it; that
  // byte is random heap data and otherwise shows up as an extra character at
  // the end of chat messages and commands
  const end = Math.max(4, data.length - 1);
  const terminator = data.indexOf(0, 4);
  const stop = terminator >= 0 && terminator < end ? terminator : end;
  const decoded = Buffer.from(data.subarray(4, stop)).toString("utf8");
  // Preserve protocol line separators. A bad byte ends the payload instead of
  // concatenating printable garbage after it into the preceding field.
  return decoded.split(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f-\u009f\ufffd]/, 1)[0] ?? "";
}
