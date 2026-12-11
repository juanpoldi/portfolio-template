# Changelog

**English** · [Español](CHANGELOG.es.md)

All notable changes to this project are documented in this file. The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project follows [Semantic Versioning](https://semver.org/).

## [0.2.0] - 2026-12-11

A security release. Updating is recommended for everyone: `npm audit` now reports 0 vulnerabilities.

### Security

- Astro goes from 7.2.4 to 7.5.0, which fixes a critical vulnerability (remote code execution through AVIF images) and several XSS issues.
- Updated build dependencies with known vulnerabilities: devalue, fast-uri, fast-xml-parser, js-yaml, sharp and smol-toml.
- An `overrides` entry in `package.json` forces patched versions of css-select and css-what inside svgo, which has not updated them yet. Thanks to a community member for reporting it and proposing the fix.
- The JSON-LD structured data escapes `<`, so a title or description containing `</script>` can no longer break out of the block.

### Changed

- Node.js `>= 22.23.4` is now required, the minimum for Astro 7.5.

### How to update

1. Check your Node version with `node -v` and update it if it is below 22.23.4.
2. Bring in the changes: `git pull` if you cloned the repository, or copy `package.json` and `package-lock.json` from this version into your project. If you have edited your `package.json`, keep your changes and copy over the `engines`, `dependencies` and `overrides` fields.
3. Run `npm install`, then `npm run build` to check that everything still builds.

## Before 0.2.0

This is the first entry in the changelog. Earlier versions were not numbered (`package.json` said 0.0.1); their changes are in the commit history.

[0.2.0]: https://github.com/juanpoldi/portfolio-template/releases/tag/v0.2.0
