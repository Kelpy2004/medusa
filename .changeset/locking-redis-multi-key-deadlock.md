---
"@medusajs/locking-redis": patch
---

fix(locking-redis): acquire keys in order and release them when execute times out

`execute` with several keys took them all at once, so two callers could each
hold a key the other was waiting for and both time out, even when they passed
the keys in the same order. Keys are now taken one at a time in sorted order.
When `execute` timed out, the keys it had already taken stayed locked for the
whole lease, because the cleanup only ran if the acquisition succeeded. It now
also runs when the acquisition gives up.
