# @lucid-softworks/array-key-by

Index values by arbitrary keys in a `Map`. Later duplicate keys win.

```ts
import { keyBy } from "@lucid-softworks/array-key-by";

const users = [
  { id: "user-1", name: "Ada" },
  { id: "user-2", name: "Grace" },
];
const usersById = keyBy(users, (user) => user.id);
```
