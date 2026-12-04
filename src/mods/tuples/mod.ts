export type tupleref = externref

/**
 * Tuples are external references to tuples of values (e.g. arrays in JavaScript)
 */
export namespace tuples {

  /**
   * Create a new tuple
   * @param arg0 
   */
  // @ts-ignore: decorator
  @external("tuples", "create")
  export declare function create0(): tupleref

  /**
   * Create a new tuple with the given arguments
   * @param arg0 
   */
  // @ts-ignore: decorator
  @external("tuples", "create")
  export declare function create1(arg0: unknown): tupleref

  /**
   * Create a new tuple with the given arguments
   * @param arg0 
   */
  // @ts-ignore: decorator
  @external("tuples", "create")
  export declare function create2(arg0: unknown, arg1: unknown): tupleref

  /**
   * Create a new tuple with the given arguments
   * @param arg0 
   */
  // @ts-ignore: decorator
  @external("tuples", "create")
  export declare function create3(arg0: unknown, arg1: unknown, arg2: unknown): tupleref

  /**
   * Create a new tuple with the given arguments
   * @param arg0 
   */
  // @ts-ignore: decorator
  @external("tuples", "create")
  export declare function create4(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): tupleref

  /**
   * Create a new tuple with the given arguments
   * @param arg0 
   */
  // @ts-ignore: decorator
  @external("tuples", "create")
  export declare function create5(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): tupleref

  /**
   * Create a new tuple with the given arguments
   * @param arg0 
   */
  // @ts-ignore: decorator
  @external("tuples", "create")
  export declare function create6(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown): tupleref

  /**
   * Create a new tuple with the given arguments
   * @param arg0 
   */
  // @ts-ignore: decorator
  @external("tuples", "create")
  export declare function create7(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown): tupleref

  /**
   * Create a new tuple with the given arguments
   * @param arg0 
   */
  // @ts-ignore: decorator
  @external("tuples", "create")
  export declare function create8(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown, arg7: unknown): tupleref

  /**
   * Create a new tuple with the given arguments
   * @param arg0 
   */
  // @ts-ignore: decorator
  @external("tuples", "create")
  export declare function create9(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown, arg7: unknown, arg8: unknown): tupleref

  /**
   * Get the length of the given tuple
   * @param tuple 
   */
  // @ts-ignore: decorator: decorator
  @external("tuples", "length")
  export declare function length(tuple: tupleref): i32

  /**
   * Get the value at the given index in the given tuple
   * @param tuple 
   * @param index 
   */
  // @ts-ignore: decorator
  @external("tuples", "get")
  export declare function get<T>(tuple: tupleref, index: i32): T

  /**
   * Concatenate two tuples (e.g. [...left, ...right] in JavaScript)
   * @param left 
   * @param right 
   */
  // @ts-ignore: decorator
  @external("tuples", "concat")
  export declare function concat(left: tupleref, right: tupleref): tupleref

  /**
   * Slice the given tuple from the given start index (inclusive) to the given until index (exclusive)
   * @param tuple 
   * @param start 
   * @param until 
   */
  // @ts-ignore: decorator
  @external("tuples", "slice")
  export declare function slice(tuple: tupleref, start: i32, until: i32): tupleref

}