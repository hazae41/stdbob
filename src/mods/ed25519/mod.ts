import { blobref } from "../blobs/mod";

/**
 * Ed25519 elliptic curve digital signature algorithm
 */
export namespace ed25519 {

  /**
   * Verify that the given signature is valid for the given payload and public key
   * @param identity 
   * @param signature 
   * @param message 
   */
  // @ts-ignore: decorator
  @external("ed25519", "verify")
  export declare function verify(identity: blobref, signature: blobref, message: blobref): bool

}