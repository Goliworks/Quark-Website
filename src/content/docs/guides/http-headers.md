---
title: HTTP Headers
description: Learn how to add, change and remove HTTP headers in Quark
---

Quark allows you to manipulate HTTP headers at multiple levels, giving you fine-grained control over request and response headers. You can add, modify, or remove headers at the server, service, location, or file server level.

## Header manipulation basics

Headers can be manipulated in two ways:

- **set**: Add a new header or override an existing one
- **del**: Remove specific headers

For proxy locations, you can manipulate both **request headers** (sent to the backend) and **response headers** (sent to the client).

For file servers, you can only manipulate **response headers** (sent to the client when serving files).

### Headers set by Quark

Quark sets these headers on every request it sends to a backend:

| Header              | Value                                          |
| ------------------- | ---------------------------------------------- |
| `Host`              | Host and port of the backend                   |
| `X-Forwarded-For`   | IP address of the client                       |
| `X-Forwarded-Host`  | Host requested by the client                   |
| `X-Forwarded-Proto` | Protocol used by the client, `http` or `https` |

They replace any value sent by the client. You can change or remove them with `request.set` and `request.del`.

When Quark serves a file, it sets `Content-Type`. It doesn't send `Cache-Control`, `ETag` or `Last-Modified`, so set `Cache-Control` yourself to control caching.

Header values are sent exactly as written. Variables are not supported.

### Server-level headers

Headers defined at the server level apply to all services using that server:

```toml
[servers.main.headers.locations]
request.set."X-Environment" = "production"
request.del = ["X-Custom-Header"]
response.set."X-Server" = "Quark"
response.del = ["Server"]

[servers.main.headers.file_servers]
set."X-Served-By" = "Quark"
```

These headers apply to:

- All locations (proxy routes) in services using this server
- All file servers in services using this server

### Service-level headers

Headers defined at the service level apply to all locations and file servers within that service:

```toml
[services.my_app]
domain = "example.com"

[services.my_app.headers.locations]
request.set."X-App-Name" = "MyApp"
request.del = ["Cookie"]
response.set."X-Content-Type-Options" = "nosniff"
response.del = ["X-Powered-By"]

[services.my_app.headers.file_servers]
set."Cache-Control" = "public, max-age=3600"
del = ["X-Served-By"]
```

Service-level headers override server-level headers if there's a conflict.

### Location-level headers

Headers can be defined for individual proxy locations:

```toml
[[services.my_app.locations]]
source = "/api/*"
target = "http://192.168.1.10:8080"
headers.request.set."X-API-Key" = "secret-key"
headers.request.del = ["Authorization"]
headers.response.set."X-API-Version" = "v2"
headers.response.del = ["X-Internal-Header"]
```

Location-level headers override service-level and server-level headers.

### File server-level headers

Headers can be defined for individual file servers:

```toml
[[services.my_site.file_servers]]
source = "/static/*"
target = "/var/www/static"
headers.set."Cache-Control" = "public, max-age=31536000, immutable"
headers.set."X-Content-Type-Options" = "nosniff"
headers.del = ["X-Served-By"]
```

File server headers only affect response headers (you cannot modify request headers since there's no backend).

## Header priority and cascading

Headers cascade from the most general to the most specific level:

1. Server-level (applies to all services on that server)
2. Service-level (applies to all locations/file servers in that service)
3. Location/File server-level (applies only to that specific route)

If a header is set at multiple levels, the most specific level wins. Use the same capitalization at every level.

Removals add up: a header listed in `del` at any level is removed, even if a more specific level sets it.

```toml
[servers.main.headers.locations]
response.set."X-Frame-Options" = "DENY"
response.set."X-Server" = "Quark"

[services.my_app.headers.locations]
response.set."X-Server" = "MyApp"  # Overrides server-level
response.set."X-App-Version" = "1.0"

[[services.my_app.locations]]
source = "/api/*"
target = "http://192.168.1.10:8080"
headers.response.set."X-Server" = "API"  # Overrides service-level
headers.response.set."X-Rate-Limit" = "1000"
```

Final headers for requests to `/api/*`:

- `X-Frame-Options: DENY` (from server)
- `X-App-Version: 1.0` (from service)
- `X-Server: API` (from location, overrides service and server)
- `X-Rate-Limit: 1000` (from location)
