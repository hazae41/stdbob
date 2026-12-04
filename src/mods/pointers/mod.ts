/**
 * Convert between externrefs and local i32 indices (for use in data structures)
 */
export namespace pointers {

  /**
   * Convert an externref to an i32 index
   * @param ref 
   */
  // @ts-ignore: decorator
  @external("pointers", "numerize")
  export declare function numerize(ref: externref): i32

  /**
   * Convert an i32 index back to an externref
   * @param index 
   */
  // @ts-ignore: decorator
  @external("pointers", "denumerize")
  export declare function denumerize(index: i32): externref

}