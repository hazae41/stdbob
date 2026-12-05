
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
   * Convert an i32 index back to a value
   */
  // @ts-ignore: decorator
  @external("pointers", "denumerize")
  export declare function denumerize<T>(index: i32): T

}