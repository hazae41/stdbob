export type wrapref = externref

/**
 * Tuples are external references to tuples of values (e.g. arrays in JavaScript)
 */
export namespace wraps {

  /**
   * Wrap a value into a wrapref
   */
  // @ts-ignore: decorator
  @external("wraps", "wrap")
  export declare function wrap<T>(value: T): wrapref

  /**
   * Unwrap a value or throw if it's null
   */
  // @ts-ignore: decorator
  @external("wraps", "unwrap")
  export declare function unwrap<T>(wrap: wrapref): T

}