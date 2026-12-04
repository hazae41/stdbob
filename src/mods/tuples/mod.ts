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
  export declare function create(): tupleref

  /**
   * Create a new tuple with the given arguments
   * @param arg0 
   */
  // @ts-ignore: decorator
  @external("tuples", "create")
  export declare function create1<A>(arg0: A): tupleref

  /**
   * Create a new tuple with the given arguments
   * @param arg0 
   */
  // @ts-ignore: decorator
  @external("tuples", "create")
  export declare function create2<A, B>(arg0: A, arg1: B): tupleref

  /**
   * Create a new tuple with the given arguments
   * @param arg0 
   */
  // @ts-ignore: decorator
  @external("tuples", "create")
  export declare function create3<A, B, C>(arg0: A, arg1: B, arg2: C): tupleref

  /**
   * Create a new tuple with the given arguments
   * @param arg0 
   */
  // @ts-ignore: decorator
  @external("tuples", "create")
  export declare function create4<A, B, C, D>(arg0: A, arg1: B, arg2: C, arg3: D): tupleref

  /**
   * Create a new tuple with the given arguments
   * @param arg0 
   */
  // @ts-ignore: decorator
  @external("tuples", "create")
  export declare function create5<A, B, C, D, E>(arg0: A, arg1: B, arg2: C, arg3: D, arg4: E): tupleref

  /**
   * Create a new tuple with the given arguments
   * @param arg0 
   */
  // @ts-ignore: decorator
  @external("tuples", "create")
  export declare function create6<A, B, C, D, E, F>(arg0: A, arg1: B, arg2: C, arg3: D, arg4: E, arg5: F): tupleref

  /**
   * Create a new tuple with the given arguments
   * @param arg0 
   */
  // @ts-ignore: decorator
  @external("tuples", "create")
  export declare function create7<A, B, C, D, E, F, G>(arg0: A, arg1: B, arg2: C, arg3: D, arg4: E, arg5: F, arg6: G): tupleref

  /**
   * Create a new tuple with the given arguments
   * @param arg0 
   */
  // @ts-ignore: decorator
  @external("tuples", "create")
  export declare function create8<A, B, C, D, E, F, G, H>(arg0: A, arg1: B, arg2: C, arg3: D, arg4: E, arg5: F, arg6: G, arg7: H): tupleref

  /**
   * Create a new tuple with the given arguments
   * @param arg0 
   */
  // @ts-ignore: decorator
  @external("tuples", "create")
  export declare function create9<A, B, C, D, E, F, G, H, I>(arg0: A, arg1: B, arg2: C, arg3: D, arg4: E, arg5: F, arg6: G, arg7: H, arg8: I): tupleref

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