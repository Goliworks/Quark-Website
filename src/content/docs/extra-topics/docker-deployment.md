---
title: Docker deployment
description: Run Quark in a container with Docker Compose
---

Each Linux release includes a `Dockerfile` and a `docker-compose.yml` file. You can use them as they are or adapt them to your needs.

## Start Quark

You need Docker with Docker Compose.

1. Download the latest Linux release for your processor from [GitHub](https://github.com/Goliworks/Quark/releases), then extract it. Adapt the file name to the one you downloaded.

    ```bash
    tar -xvf quark-0.4.2-x86_64-linux.tar.gz
    cd quark-0.4.2-x86_64-linux
    ```

2. Create the configuration file. Quark doesn't start without it, but it can be empty.

    ```bash
    sudo mkdir -p /etc/quark
    sudo touch /etc/quark/config.toml
    ```

3. Build and start the container.

    ```bash
    docker compose up -d
    ```

Quark is available at `http://localhost:8080`. It displays a welcome page until you define a service.

You don't need to run `install.sh`.

## Settings

Set these variables in a `.env` file, next to `docker-compose.yml`:

| Variable      | Default          | Description                                     |
| ------------- | ---------------- | ----------------------------------------------- |
| `HTTP_PORT`   | `8080`           | HTTP port on your machine                       |
| `HTTPS_PORT`  | `8443`           | HTTPS port on your machine                      |
| `CONFIG_PATH` | `/etc/quark`     | Configuration directory                         |
| `CONFIG_FILE` | `config.toml`    | Name of the file in the configuration directory |
| `LOGS_PATH`   | `/var/log/quark` | Log directory                                   |
| `STATIC_PATH` | `/var/www`       | Directory of the static files                   |
| `TLS_PATH`    | `/etc/ssl`       | Directory of the TLS certificates               |

For example, for a public website:

```bash
HTTP_PORT=80
HTTPS_PORT=443
STATIC_PATH=/srv/websites
```

Run `docker compose up -d` again to apply the changes. To use a file with another name, run `docker compose --env-file .env.custom up -d`.

### Ports

Choose the ports with `HTTP_PORT` and `HTTPS_PORT`, and keep the default ports of the `main` server in `config.toml`.

The automatic redirection to HTTPS always sends visitors to port 443. It only works if `HTTPS_PORT` is `443`.

## Paths in the configuration

Quark only sees the directories of the container. Use these paths in `config.toml`:

| On your machine | In `config.toml` |
| --------------- | ---------------- |
| `CONFIG_PATH`   | `/etc/quark`     |
| `LOGS_PATH`     | `/var/log/quark` |
| `STATIC_PATH`   | `/quark/static`  |
| `TLS_PATH`      | `/etc/ssl`       |

For example, if your website is in `/var/www/my_site`:

```toml
[services.my_site]
domain = "example.com"
tls.certificate = "/etc/ssl/certs/example.com.crt"
tls.key = "/etc/ssl/private/example.com.key"

[[services.my_site.file_servers]]
source = "/*"
target = "/quark/static/my_site"
```