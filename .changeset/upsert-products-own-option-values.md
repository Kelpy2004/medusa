---
"@medusajs/product": patch
---

fix(product): return only the product's own option values from `upsertProducts`

`upsertProducts` returned every value of a shared option for the products it
updated, in no set order. It now narrows and sorts them like `createProducts`
and `updateProducts` do, so workflows that batch update products no longer carry
the values of the whole option.
