import { tupleref } from "../mod";
import { textref } from "../texts/mod";
import { wrapref } from "../wraps/mod";

export type recordref = externref

/**
 * Records are external references to records of values (e.g. objects in JavaScript)
 */
export namespace records {

  /**
   * Create a new record
   */
  // @ts-ignore: decorator
  @external("records", "create")
  export declare function create(): recordref

  /**
   * Get the value at the given index in the given record in a wrapref or null if not found
   */
  // @ts-ignore: decorator
  @external("records", "get")
  export declare function get(record: recordref, key: textref): wrapref

  /**
   * Set the value at the given index in the given record
   */
  // @ts-ignore: decorator
  @external("records", "set")
  export declare function set<T>(record: recordref, key: textref, value: T): void

  /**
   * Concatenate two records (e.g. {...left, ...right} in JavaScript)
   */
  // @ts-ignore: decorator
  @external("records", "concat")
  export declare function concat(left: recordref, right: recordref): recordref

  /**
   * Get the entries of a given record
   */
  // @ts-ignore: decorator
  @external("records", "entries")
  export declare function entries(record: recordref): tupleref

}