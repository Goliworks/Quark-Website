---
title: Services configuration
description: Configuration reference for services
---

The `[services.<name>]` section defines individual services that Quark will handle. Each service corresponds to a domain and can include reverse proxy locations, static file servers, redirections, and TLS configuration. At least one location, file server, or redirection must be defined for each service.

## Parameters

### `domain`

- **Type**: `String`
- **Required**: Yes
- **Description**: The public domain name for this service. This is how Quark identifies which service should handle incoming requests. Can be specified with or without the `www` subdomain to control automatic _www redirection_ behavior (e.g., `example.com` redirects _www_ to _non-www_ and `www.example.com` redirects _non-www_ to _www_).

### `server`

- **Type**: `String`
- **Required**: No
- **Default**: `main`
- **Description**: Name of the server to associate with this service. If not specified, the service uses the `main` server, which always exists and doesn't need to be defined. To use another server, define it first in a `[servers.<name>]` section, otherwise Quark doesn't start (see [Multiple servers](/configuration/servers#multiple-servers)).

### `locations`

- **Type**: `Array<Location>`
- **Required**: No
- **Description**: List of reverse proxy locations. Each location defines a route pattern and target backend. See the [Locations reference](/configuration/locations) for details.

### `file_servers`

- **Type**: `Array<FileServer>`
- **Required**: No
- **Description**: List of static file server configurations. Each file server defines a route pattern and local directory to serve. See the [File servers reference](/configuration/file-servers) for details.

### `redirections`

- **Type**: `Array<Redirection>`
- **Required**: No
- **Description**: List of URL redirections. Each redirection defines a source pattern and target URL. See the [Redirections reference](/configuration/redirections) for details.

### `tls`

- **Type**: `Tls`
- **Required**: No
- **Description**: TLS/HTTPS configuration including certificate, key, and redirection settings. When configured, HTTPS is enabled on the server's `https_port`. See [TLS options](#tls-options) below.

### `headers`

- **Type**: `Headers`
- **Required**: No
- **Description**: HTTP header manipulation rules that apply to all locations and file servers in this service. These headers are applied at the service level and can override server-level headers or be overridden by location-level headers. See the [Headers reference](/configuration/headers) for details.

## TLS options

### `tls.certificate`

- **Type**: `String`
- **Required**: Yes, to enable HTTPS
- **Description**: Path to the certificate file, in PEM format. The file must contain the full chain: your certificate first, then the intermediate certificates.

### `tls.key`

- **Type**: `String`
- **Required**: Yes, to enable HTTPS
- **Description**: Path to the private key of the certificate, in PEM format.

### `tls.redirection`

- **Type**: `Boolean`
- **Required**: No
- **Default**: `true`
- **Description**: Redirect HTTP requests to HTTPS.

## Example

```toml
[services.my_app]
domain = "example.com"
server = "main"
tls.certificate = "/etc/ssl/certs/example.com.pem"
tls.key = "/etc/ssl/private/example.com.key"

[[services.my_app.locations]]
source = "/*"
target = "http://192.168.1.10:8080"
```
