import { blobref } from "../blobs/mod";

/**
 * Keccak-256 cryptographic hash function
 */
export namespace keccak256 {

  /**
   * The Keccak-256 digest of the given payload
   */
  // @ts-ignore: decorator
  @external("keccak256", "digest")
  export declare function digest(message: blobref): blobref

}