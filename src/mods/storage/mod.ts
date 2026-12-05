import { wrapref } from "../wraps/mod";

/**
 * Persistent public key-value storage
 */
export namespace storage {

  /**
   * Get the value associated with the given key in a wrapref or null if not found
   */
  // @ts-ignore: decorator
  @external("storage", "get")
  export declare function get<K>(key: K): wrapref

  /**
   * Set the value associated with the given key
   */
  // @ts-ignore: decorator
  @external("storage", "set")
  export declare function set<K, V>(key: K, value: V): void

}