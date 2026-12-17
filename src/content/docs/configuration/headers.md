---
title: Headers configuration
description: Configuration reference for headers
---

Headers can be added, changed or removed at the server, service and route levels. See the [HTTP headers guide](/guides/http-headers) for how the levels combine.

## Where to define headers

| Level   | Locations                             | File servers                             |
| ------- | ------------------------------------- | ---------------------------------------- |
| Server  | `[servers.<name>.headers.locations]`  | `[servers.<name>.headers.file_servers]`  |
| Service | `[services.<name>.headers.locations]` | `[services.<name>.headers.file_servers]` |
| Route   | `headers` in the location             | `headers` in the file server             |

Locations accept `request` and `response`, each with `set` and `del`. File servers only send responses, so they accept `set` and `del` directly.

## Parameters

### `set`

- **Type**: `Table<String, String>`
- **Required**: No
- **Description**: Headers to add. An existing header with the same name is replaced. Values are sent exactly as written.

### `del`

- **Type**: `Array<String>`
- **Required**: No
- **Description**: Names of the headers to remove. Removals are applied after `set`.

## Example

```toml
[servers.main.headers.locations]
response.set."X-Frame-Options" = "DENY"

[servers.main.headers.file_servers]
set."Cache-Control" = "public, max-age=3600"

[[services.my_app.locations]]
source = "/*"
target = "http://192.168.1.10:8080"
headers.request.set."X-App-Name" = "MyApp"
headers.response.del = ["X-Powered-By"]
```
