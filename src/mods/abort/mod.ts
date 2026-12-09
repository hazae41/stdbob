import { env } from "../env/mod"
import { texts } from "../texts/mod"

export function abort(message: string | null, fileName: string | null, lineNumber: u32, columnNumber: u32): void {
  if (message != null)
    env.panic<void>(texts.fromString(`${message} (./${fileName}:${lineNumber}:${columnNumber})`))
  else
    env.panic<void>(texts.fromString(`An error occured (./${fileName}:${lineNumber}:${columnNumber})`))
}