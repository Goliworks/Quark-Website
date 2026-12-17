---
title: Reverse Proxy
description: Learn how to configure a reverse proxy in Quark
---

Quark acts as a reverse proxy by forwarding incoming HTTP/HTTPS requests to one or more backend servers. This allows you to route traffic based on domains and paths while handling TLS termination at the proxy level.

## Basic configuration

To configure a reverse proxy, you need to define a service with at least one location that specifies where to forward requests.

```toml
[services.my_app]
domain = "example.com"

[[services.my_app.locations]]
source = "/*"
target = "http://192.168.1.10:8080"
```

This configuration will:

- Listen for requests to example.com
- Forward all paths (/\*) to the backend server at http://192.168.1.10:8080

## Path-based routing

You can define multiple locations to route different paths to different backends:

```toml
[[services.my_app.locations]]
source = "/api/*"
target = "http://192.168.1.10:8080"

[[services.my_app.locations]]
source = "/admin/*"
target = "http://192.168.1.20:9000"

[[services.my_app.locations]]
source = "/*"
target = "http://192.168.1.30:3000"
```

The order of the routes in the file doesn't matter: the longest matching path wins. Here, `/api/users` goes to the first backend, even if `/*` is defined before `/api/*`.

A source that ends with `/*` matches everything under that path. Without `/*`, it only matches that exact path, with or without a trailing slash.

If two routes have the same path, locations are checked first, then file servers, then redirections.

### Path sent to the backend

The part of the path matched by `source` is removed, and the rest is added to the target:

| Source   | Target                         | Request      | Sent to the backend                  |
| -------- | ------------------------------ | ------------ | ------------------------------------ |
| `/api/*` | `http://192.168.1.10:8080`     | `/api/users` | `http://192.168.1.10:8080/users`     |
| `/api/*` | `http://192.168.1.10:8080/api` | `/api/users` | `http://192.168.1.10:8080/api/users` |
| `/*`     | `http://192.168.1.10:8080`     | `/api/users` | `http://192.168.1.10:8080/api/users` |

If your backend expects the prefix, add it to the target as in the second line.

## Multiple services

You can host multiple services on the same Quark instance by defining multiple service sections:

```toml
[services.app1]
domain = "app1.com"

[[services.app1.locations]]
source = "/*"
target = "http://192.168.1.10:8080"

[services.app2]
domain = "app2.com"

[[services.app2.locations]]
source = "/*"
target = "http://192.168.1.20:9000"
```

Each service is identified by its domain name, allowing Quark to route requests to the appropriate backend.

## HTTPS backends

The target can use `https://`:

```toml
[[services.my_app.locations]]
source = "/*"
target = "https://backend.example.com"
```

Quark checks the backend's certificate against the certificate authorities installed on your system. If the backend uses a self-signed certificate, the request fails with a `502` error. For development, you can turn this check off with [`tls_proxy_verify`](/configuration/global).

## Error responses

| Code  | Cause                                                                       |
| ----- | --------------------------------------------------------------------------- |
| `500` | No service matches the domain, or no route matches the path                 |
| `502` | The connection to the backend failed                                        |
| `503` | The [`max_requests`](/configuration/global) limit is reached                |
| `504` | The backend didn't respond within [`proxy_timeout`](/configuration/servers) |

## Limitations

- Quark uses HTTP/1.1 to talk to backends, even when the client uses HTTP/2.
- WebSocket connections are not supported.
