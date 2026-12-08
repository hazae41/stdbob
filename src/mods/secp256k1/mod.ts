import { blobref } from "../blobs/mod";

/**
 * Secp256k1 elliptic curve digital signature algorithm
 */
export namespace secp256k1 {

  /**
   * Recover the public key from the given signature and payload
   */
  // @ts-ignore: decorator
  @external("secp256k1", "recover")
  export declare function recover(signature: blobref, digest: blobref): blobref

}