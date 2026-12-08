import { blobref, blobs } from "../blobs/mod"

export type textref = externref

/**
 * Texts are external references to strings (e.g. string in JavaScript)
 */
export namespace texts {

  /**
   * The length of the given text
   */
  // @ts-ignore: decorator
  @external("texts", "length")
  export declare function length(text: textref): i32

  /**
   * Concatenate two texts
   */
  // @ts-ignore: decorator
  @external("texts", "concat")
  export declare function concat(left: textref, right: textref): textref

  /**
   * True if left and right are equal
   */
  // @ts-ignore: decorator
  @external("texts", "equals")
  export declare function equals(left: textref, right: textref): bool

  /**
   * True if left includes right (at any offset)
   */
  // @ts-ignore: decorator
  @external("texts", "includes")
  export declare function includes(haystack: textref, needle: textref): bool

  /**
   * Slice the given text from start (inclusive) to until (exclusive)
   */
  // @ts-ignore: decorator
  @external("texts", "slice")
  export declare function slice(text: textref, start: i32, until: i32): textref

  /**
   * Create a text from a UTF-8 blob
   */
  // @ts-ignore: decorator
  @external("texts", "from_utf8")
  export declare function fromUtf8(blob: blobref): textref

  /**
   * Convert a text to a UTF-8 blob
   */
  // @ts-ignore: decorator
  @external("texts", "to_utf8")
  export declare function toUtf8(text: textref): blobref

  /**
   * Convert the given text to uppercase
   */
  // @ts-ignore: decorator
  @external("texts", "to_uppercase")
  export declare function toUppercase(text: textref): textref

  /**
   * Convert the given text to lowercase
   */
  // @ts-ignore: decorator
  @external("texts", "to_lowercase")
  export declare function toLowercase(text: textref): textref

  /**
   * Trim the given text by removing whitespace from both ends
   */
  // @ts-ignore: decorator
  @external("texts", "trim")
  export declare function trim(text: textref): textref

  /**
   * Create a text from a string
   * @returns 
   */
  export function fromString(string: string): textref {
    const utf8 = Uint8Array.wrap(String.UTF8.encode(string))

    const blob = blobs.save(utf8)
    const text = fromUtf8(blob)

    return text
  }

  /**
   * Convert a text to a string
   * @returns 
   */
  export function toString(text: textref): string {
    const blob = toUtf8(text)
    const utf8 = blobs.load(blob)

    const string = String.UTF8.decode(utf8.buffer)

    return string
  }

}