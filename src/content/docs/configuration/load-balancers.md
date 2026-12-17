---
title: Load balancers configuration
description: Configuration reference for Load balancers
---

The `[loadbalancers.<name>]` section defines load balancers that distribute incoming traffic across multiple backend servers. Load balancers can be referenced in location targets using the syntax `http://${loadbalancer_name}:port`.

## Parameters

### `algo`

- **Type**: `String`
- **Required**: Yes
- **Description**: The load balancing algorithm to use. Supported values are `round_robin` for even distribution across all backends, and `ip_hash` for session persistence by routing the same client IP to the same backend. With any other value, all requests go to the first backend.

### `backends`

- **Type**: `Array<String>`
- **Required**: Yes
- **Description**: List of backend server IP addresses or hostnames. Each one can include a port (e.g., `192.168.1.10:8080`). In that case, leave the port out of the location's target.

### `weights`

- **Type**: `Array<Integer>`
- **Required**: No
- **Description**: List of weights for weighted round robin load balancing. Only applicable when `algo` is `round_robin`. Set one weight per backend, in the same order. A backend without a weight counts as `1`. Higher weights receive proportionally more traffic.
