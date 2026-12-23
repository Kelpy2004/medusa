---
"@medusajs/core-flows": patch
---

fix(core-flows): share the guest customer between carts created in parallel

When several carts were created at once with the same new email, only one could
create the guest customer and the others failed with "already exists". They now
use the guest customer that was just created.
