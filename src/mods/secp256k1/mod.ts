import { blobref } from "../blobs/mod";

/**
 * Secp256k1 elliptic curve digital signature algorithm
 */
export namespace secp256k1 {

  /**
   * Verify that the given signature is valid for the given payload and public key
   * @param identity 
   * @param signature 
   * @param payload 
   */
  // @ts-ignore: decorator
  @external("secp256k1", "verify")
  export declare function verify(identity: blobref, signature: blobref, digest: blobref): bool

  /**
   * Recover the public key from the given signature and payload
   * @param signature 
   * @param payload 
   */
  // @ts-ignore: decorator
  @external("secp256k1", "recover")
  export declare function recover(signature: blobref, digest: blobref): blobref

}