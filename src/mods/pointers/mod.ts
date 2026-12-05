import { wrapref } from "../wraps/mod";

/**
 * Convert between values and local i32 indices (for use in data structures)
 */
export namespace pointers {

  /**
   * Convert a value to an i32 index
   */
  // @ts-ignore: decorator
  @external("pointers", "numerize")
  export declare function numerize<T>(value: T): i32

  /**
   * Convert an i32 index back to a value in a wrapref or null if not found
   */
  // @ts-ignore: decorator
  @external("pointers", "denumerize")
  export declare function denumerize(index: i32): wrapref

}