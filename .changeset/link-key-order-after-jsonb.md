---
"@medusajs/modules-sdk": patch
---

fix(modules-sdk): find the link module when a link's keys come back in a different order

`Link` looked up the link module from the order of the keys in the link object.
A stored workflow keeps its context in a `jsonb` column, which doesn't preserve
key order, so compensating it after a reload could throw and leave the links in
the database. The given order is still tried first, and the reverse is used only
when nothing matches.
