import { textref } from "../texts/mod";

export type recordref = externref

/**
 * Records are external references to records of values (e.g. objects in JavaScript)
 */
export namespace records {

  /**
   * Create a new record
   * @param arg0 
   */
  // @ts-ignore: decorator
  @external("records", "create")
  export declare function create(): recordref

  /**
   * Get the value at the given index in the given record
   * @param record 
   * @param index 
   */
  // @ts-ignore: decorator
  @external("records", "get")
  export declare function get<T>(record: recordref, key: textref): T

  /**
   * Set the value at the given index in the given record
   * @param record 
   * @param index 
   * @param value 
   */
  // @ts-ignore: decorator
  @external("records", "set")
  export declare function set(record: recordref, key: textref, value: unknown): void

  /**
   * Concatenate two records (e.g. {...left, ...right} in JavaScript)
   * @param left 
   * @param right 
   */
  // @ts-ignore: decorator
  @external("records", "concat")
  export declare function concat(left: recordref, right: recordref): recordref

}