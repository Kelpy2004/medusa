---
"@medusajs/core-flows": patch
---

fix(core-flows): keep the guest customer when a workflow that created it fails

`findOrCreateCustomerStep` deleted the guest customer it created when the
workflow failed later. Another cart with the same email could already be using
that customer, and every later update of that cart failed with a 404. The guest
is now kept, and the next cart with the same email reuses it.
