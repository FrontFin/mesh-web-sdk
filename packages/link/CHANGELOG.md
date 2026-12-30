# Changelog

All notable changes to `@meshconnect/web-link-sdk` are documented here.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).
Older releases are on [GitHub Releases](https://github.com/FrontFin/mesh-web-sdk/releases).

## [Unreleased]

## [3.18.1] - 2026-12-30

### Fixed

- Full-screen Link on mobile now stays clear of the status bar and home indicator when the host page draws edge to edge (`viewport-fit=cover`), so the close button can be tapped.

## [3.18.0] - 2026-12-10

### Added

- Xverse Bitcoin wallet works when Link runs in an iframe.

### Changed

- `@meshconnect/uwc-bridge-parent` updated from 1.8.0 to 1.9.0.

## [3.17.0] - 2026-11-26

### Added

- Bitget and OKX Bitcoin wallets work when Link runs in an iframe.

### Changed

- `@meshconnect/uwc-bridge-parent` updated from 1.7.4 to 1.8.0.

## [3.16.0] - 2026-11-23

### Added

- `linkLoadFailed` event, sent when Link doesn't finish loading within 20 seconds after `openLink`.

## [3.15.3] - 2026-11-19

### Fixed

- Typing in Link works when Link opens over a react-aria modal on the host page.

[Unreleased]: https://github.com/FrontFin/mesh-web-sdk/compare/3.18.1...HEAD
[3.18.1]: https://github.com/FrontFin/mesh-web-sdk/compare/3.18.0...3.18.1
[3.18.0]: https://github.com/FrontFin/mesh-web-sdk/compare/3.17.0...3.18.0
[3.17.0]: https://github.com/FrontFin/mesh-web-sdk/compare/3.16.0...3.17.0
[3.16.0]: https://github.com/FrontFin/mesh-web-sdk/compare/3.15.3...3.16.0
[3.15.3]: https://github.com/FrontFin/mesh-web-sdk/compare/3.15.2...3.15.3
