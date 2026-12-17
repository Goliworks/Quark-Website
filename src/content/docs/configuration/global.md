---
title: Global configuration
description: Global configuration reference
---

The `[global]` section contains server-wide settings that apply to all servers and services in your Quark configuration. This section is optional—if not specified, default values are used.

## Parameters

### `backlog`

- **Type**: `Integer`
- **Required**: No
- **Default**: `4096`
- **Description**: Maximum number of pending connections the server can queue. This determines how many connection requests can wait while the server is busy processing other requests.

### `max_connections`

- **Type**: `Integer`
- **Required**: No
- **Default**: `1024`
- **Description**: Maximum number of simultaneous client connections allowed across all servers. Once this limit is reached, new connection attempts will be rejected until existing connections are closed.

### `max_requests`

- **Type**: `Integer`
- **Required**: No
- **Default**: `100`
- **Description**: Maximum number of simultaneous HTTP requests the server can process. This limits concurrent request handling to prevent resource exhaustion. Once the limit is reached, new requests receive a `503` error.

### `keepalive`

- **Type**: `Boolean`
- **Required**: No
- **Default**: `true`
- **Description**: Enable or disable HTTP keep-alive. When enabled, HTTP/1.1 connections remain open between requests, and HTTP/2 connections are checked with regular probes.

### `keepalive_timeout`

- **Type**: `Integer`
- **Required**: No
- **Default**: `60`
- **Description**: Time in seconds to wait for the answer to a keep-alive probe. Without an answer, the connection is closed. Only applies to HTTP/2 connections when `keepalive` is enabled. To close inactive connections, use `idle_timeout`.

### `keepalive_interval`

- **Type**: `Integer`
- **Required**: No
- **Default**: `20`
- **Description**: Interval in seconds between HTTP keep-alive probes. The server sends probes to detect if the client is still connected. Only applies to HTTP/2 connections when `keepalive` is enabled.

### `tls_handshake_timeout`

- **Type:** `Integer`
- **Required:** No
- **Default:** `10`
- **Description:** Timeout in seconds for TLS handshake. If the TLS handshake doesn't complete within this time, the connection will be terminated.

### `http_header_timeout`

- **Type:** `Integer`
- **Required:** No
- **Default:** `30`
- **Description:** Timeout in seconds for reading HTTP headers. If the client doesn't send complete HTTP headers within this time, the connection will be terminated.

### `idle_timeout`

- **Type:** `Integer`
- **Required:** No
- **Default:** `300`
- **Description:** Timeout in seconds for idle connections. Connections that remain idle (no new request and no response data) for longer than this duration will be automatically closed. Keep this value higher than the `proxy_timeout` of your servers, otherwise slow requests are cut.

### `idle_check_interval`

- **Type:** `Integer`
- **Required:** No
- **Default:** `20`
- **Description:** Interval in seconds between checks for idle connections. The server periodically checks for idle connections at this interval and closes those that have exceeded the `idle_timeout`.

### `max_conn_per_ip`

- **Type:** `Integer`
- **Required:** No
- **Default:** `None` (no limit)
- **Description:** Maximum number of simultaneous connections allowed from a single IP address. When set, this limits how many concurrent connections a single client can maintain, providing basic rate limiting and DoS protection. Connections are counted separately for each server.

### `tls_proxy_verify`

- **Type**: `Boolean`
- **Required**: No
- **Default**: `true`
- **Description**: Enable or disable TLS certificate verification when proxying requests to an HTTPS backend. Disable only for self-signed certificates in development.

## Logs

The `[global.log]` section controls the log files. By default, Quark writes everything to `/var/log/quark/quark.log`. Before version 0.4.2, this file was named `logs.log`.

### `path`

- **Type**: `String`
- **Required**: No
- **Default**: `/var/log/quark`
- **Description**: Directory where the log files are written. If you define `[global.log]`, the directory must exist before Quark starts.

### `disable`

- **Type**: `Boolean`
- **Required**: No
- **Default**: `false`
- **Description**: Set to `true` to stop writing log files.

### `rotation`

- **Type**: `String`
- **Required**: No
- **Default**: `never`
- **Description**: How often Quark starts a new log file. Supported values are `never`, `minutely`, `hourly`, `daily` and `weekly`. The date is added to the file name (e.g., `quark.2026-12-16.log`). Quark doesn't delete old files. The directory must be writable by the `quark` user: `sudo chown quark:quark /var/log/quark`.

### `prefix`

- **Type**: `String`
- **Required**: No
- **Default**: `quark`
- **Description**: First part of the log file names.

### `suffix`

- **Type**: `String`
- **Required**: No
- **Default**: `log`
- **Description**: Extension of the log files, without the dot.

### `buffer_lines_limit`

- **Type**: `Integer`
- **Required**: No
- **Default**: `2048`
- **Description**: Maximum number of log lines kept in memory while they wait to be written.

### `lossy`

- **Type**: `Boolean`
- **Required**: No
- **Default**: `false`
- **Description**: What happens when the buffer is full. With `true`, new log lines are dropped. With `false`, Quark waits until there is room, which can slow down requests.

```toml
[global.log]
path = "/var/log/quark"
rotation = "daily"
```

## Example

Basic global configuration:

```toml
[global]
backlog = 4096
max_connections = 1024
max_requests = 100
max_conn_per_ip = 10
tls_handshake_timeout = 10
http_header_timeout = 30
idle_timeout = 180
idle_check_interval = 15
keepalive = true
keepalive_timeout = 60
keepalive_interval = 20
tls_proxy_verify = true
```
