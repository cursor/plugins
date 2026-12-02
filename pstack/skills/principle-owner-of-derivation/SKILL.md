---
name: principle-owner-of-derivation
description: "Apply when a view needs a translated id, cache key, protocol field, or display value it does not already own. Put the translation in the module that already performs that demand. Callers pass the identity they hold."
disable-model-invocation: true
---

# Owner of Derivation

A derived value has one owner. The owner is the lowest module that already performs the demand that needs it (fetch, cache, subscribe, persist, protocol encode).

Callers pass the identity they already hold. The demand module translates.

Three tests.

1. Would a second caller copy this field or this `if`? The map belongs one layer down.
2. Does this record field exist only so a child can build a wire key? The child, or the client behind it, maps.
3. Which modules mint the id being mapped? The map consults all of them. A map that misses a minter is still the neighboring-record shape.

Brand the two ids when the language allows it, so the record field cannot be written.
