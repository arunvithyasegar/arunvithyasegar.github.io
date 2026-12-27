# Rune work explorer

An opt-in browser prototype of the portfolio's three featured professional case studies. It uses [Rune](https://github.com/anomalyco/rune) directly, rather than a CSS imitation: the UI, layout, selection state and accessible controls are Rust views compiled to WebAssembly. The repository pins a pre-release dev revision and the compatible Rust and wasm-bindgen versions.

## Why a separate explorer?

The main Next.js site is statically exported, indexed and served through the existing domain. Rune's browser renderer is experimental and draws to a canvas, so replacing the existing pages would add risk to search discovery, accessibility, routing and performance. The optional explorer is an enhancement, not a replacement for the original case-study pages. Its HTML wrapper retains the native case-study links if WebAssembly is unavailable. It loads no Rune payload on the homepage or the case-study index.

## Build and test

1. Install Rust 1.99.1, the `wasm32-unknown-unknown` target and `wasm-bindgen-cli` 0.2.129. Clone Rune and check out `fe9b5cfd5409a32d66958d3ecad4645197ae2c75`.
2. `cd rune-explorer && cargo check --locked --target wasm32-unknown-unknown --lib`.
3. `cargo test --locked --lib` checks selection at 320 and 640 logical pixels. `cargo run -- --snap /tmp/work-explorer.png --tree /tmp/work-explorer.json` renders the native view headlessly. Install the platform dependencies from Rune's documentation if required.
4. From the portfolio root, run `scripts/build-rune-preview.sh /path/to/rune-checkout`. Outputs are isolated under `tmp/rune-work-explorer/`. Serve the entire directory (including snippets/assets) over HTTP on localhost and use Chrome and a second browser with WebGPU unavailable to verify interaction, keyboard operation, narrow layout and fallback links.

## Release gate

`src/data/rune-release.json` is deliberately disabled until the built browser artifact is verified. Do not flip the gate or copy the preview into `public/` without checking its bundle size against the existing static-export limits and verifying a full export with the optional route present. If a separate budget is necessary, keep core pages' limits unchanged and document the opt-in asset's measured size. Do not relax the current site's global budget merely to deploy experimental code. The preview's native fallback links and the redesigned index remain independent of Rune.
