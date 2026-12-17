---
title: Building from source
description: Build Quark yourself and create an installable archive
---

You can build Quark yourself on Linux and FreeBSD. If you only want to install it, [download the latest release](/getting-started/installation) instead.

## Requirements

- Git
- [Rust](https://www.rust-lang.org/tools/install) 1.88 or later
- A C compiler and `make`, necessary for some dependencies like `aws-lc-rs` in `rustls`
- On Linux, `musl-gcc` and the Rust target for musl

Install the system packages:

```bash
# Debian and Ubuntu
sudo apt install git build-essential musl-tools

# Fedora
sudo dnf install git gcc make musl-gcc

# FreeBSD
sudo pkg install git rust
```

On Linux, install Rust with `rustup`, then add the musl target:

```bash
rustup target add x86_64-unknown-linux-musl
```

## Get the source code

```bash
git clone --branch v0.4.2 https://github.com/Goliworks/Quark.git
cd Quark
```

`--branch` selects the version to build. Without it, you get the development version.

## Build an installable archive

Run the build script:

```bash
./tools/build.sh
```

It builds Quark for your system and creates an archive in the `dist` directory, for example `dist/quark-0.4.2-x86_64-linux.tar.gz`.

The archive contains the same files as a release. To install it, follow the [installation steps](/getting-started/installation#get-the-latest-release) from step 2.

### Options

| Option       | Values              | Default                   | Description                      |
| ------------ | ------------------- | ------------------------- | -------------------------------- |
| `--target`   | `x86_64`, `aarch64` | Your machine architecture | Processor architecture           |
| `--platform` | `linux`, `freebsd`  | Your system               | Operating system                 |
| `--libc`     | `musl`, `gnu`       | `musl`                    | C library (Linux only)           |
| `--compiler` | `cargo`, `cross`    | `cargo`                   | Tool used to build Quark         |

### Choose the C library

- `musl`: the binary works on any Linux distribution. The Docker files included in the archive need this version.
- `gnu`: the binary needs a system with the same version of glibc as the build machine, or a newer one.

```bash
./tools/build.sh --libc=gnu
```

Both versions use the same archive name, so the second build replaces the first one.

### Build for ARM64

To build for ARM64 from an x86_64 machine, install [cross](https://github.com/cross-rs/cross), start Docker, and run:

```bash
./tools/build.sh --target=aarch64 --compiler=cross
```

## Build only the binary

If you don't need an archive, use Cargo directly:

```bash
cargo build --release
```

The binary is `target/release/quark`. On Linux, it uses the C library of your system, so you don't need musl.

## Try it without installing

You can run the binary as a regular user. Create a `test.toml` file that uses a port above 1023 and a log directory you can write to:

```toml
[global.log]
path = "/tmp"

[servers.main]
port = 8080

[services.test]
domain = "localhost"

[[services.test.file_servers]]
source = "/*"
target = "/path/to/your/website"
```

Then start Quark:

```bash
./target/release/quark --config test.toml
```

Your website is available at `http://localhost:8080`. Press `Ctrl+C` to stop Quark.

Don't run it with `sudo` before you have installed Quark: as root, it needs the `quark` user, which the installer creates.
