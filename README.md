# @lucid-softworks/array-key-by

Index values by arbitrary keys in a `Map`. Later duplicate keys win.

```ts
import { keyBy } from "@lucid-softworks/array-key-by";

const usersById = keyBy(users, (user) => user.id);
```
