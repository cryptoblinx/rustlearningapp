# Rust desk

```
                    .                     .
                 .     .    RUST DESK    .     .
                    .                     .

            (\(\            (\(\            (\(\
            (-.-)           (-.-)           (-.-)
           o_(")(")        o_(")(")        o_(")(")
             | |             | |             | |
          +-------+       +-------+       +-------+
          | read  |       | try   |       | ask   |
          +-------+       +-------+       +-------+
     =====|=======|=======|=======|=======|=======|=====
     |          _____________________________          |
     |         /          The Book           \         |
     |        |    one owner. then drop.      |        |
     |         \_____________________________/         |
     |_________________________________________________|
        | |                                         | |
     ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~
           . . . .    still on this page    . . . .
```

An English study desk for Rust, built as a small website. Lessons are original notes. Each one links to the official page it follows. The [Book](https://doc.rust-lang.org/book/), [Rust by Example](https://doc.rust-lang.org/rust-by-example/), and [Rustlings](https://github.com/rust-lang/rustlings/) stay on their own sites. This project does not copy their text.

The path follows the official [Learn Rust](https://www.rust-lang.org/learn) map:

- **Start.** The Book, from installing the toolchain through ownership, structs, enums, modules, collections, `Result`, traits, lifetimes, tests, iterators, dependencies, `Box`, threads, the unsafe door, and a small loop of messages in the shape of the final project.
- **Grow.** The standard library, the error index, Cargo and rustdoc, editions and rustc, the command-line book, the embedded book, the [ANSSI Secure Rust Guidelines](https://anssi-fr.github.io/rust-guide/), and [RustSec](https://rustsec.org).
- **Master.** The [Reference](https://doc.rust-lang.org/reference/), the [Rustonomicon](https://doc.rust-lang.org/nomicon/), and the [Unstable Book](https://doc.rust-lang.org/nightly/unstable-book/).

A few Book chapters are folded into those lessons instead of standing alone: the I/O project, object-oriented patterns, and pattern syntax. The path still reaches the last project. Examples are shaped like a small agent (`Message`, a closed list of tools, `Result` from a call) once the syntax exists. Security on the desk is defensive: untrusted input, `Result` instead of `unwrap` on outside data, checked arithmetic, one owner for a secret, dependencies you can name, and unsafe kept small. It does not teach attacks.

There is no compiler in the app. A sample copies into a local `cargo` project, or into the [Playground](https://play.rust-lang.org/?version=stable&mode=debug&edition=2024) on edition 2024. `cargo new` writes the edition. Keep the year it wrote.

## Study loop

- **Today** — the next lesson, a 25/5 pomodoro (the fourth break is 15), and a stay-current card (`rustup update`, a glance at RustSec).
- **Path** — every lesson: two exercises and one puzzle.
- **Board** — Up next, Doing, Review, Solid. A solid lesson returns to Review after four days.
- **Map** — the official Start / Grow / Master links, next to the lessons.
- **Ask** — a help chat for the lesson you have open. It is not a tutor. Exercises work without it.

Progress is saved in the browser. With Cloudflare KV it syncs between browsers. The timer stays on the device.

## Local

```powershell
npm install
npm run dev
```

Copy `.dev.vars.example` to `.dev.vars` and set `ANTHROPIC_API_KEY` if you want the help chat locally. Do not commit `.dev.vars`. There is no password on `npm run dev`.

## Cloudflare

Lessons work with no password. A password is optional, and it is never stored in this repo. Set `APP_PASSWORD` as a Pages secret only when you want a private copy. Leave it unset and the site is public.

```powershell
npm run build
npx wrangler pages deploy dist --project-name rust-desk
npx wrangler pages secret put ANTHROPIC_API_KEY --project-name rust-desk
npx wrangler kv namespace create rust-desk-progress
```

Paste your namespace id into `wrangler.toml` under the `SYNC` binding, then deploy again. The id already in this file belongs to one account. A fork needs its own. The chat returns a clear unavailable state until `ANTHROPIC_API_KEY` is set.

For a private copy, after the deploy:

```powershell
npx wrangler pages secret put APP_PASSWORD --project-name rust-desk
```

`robots.txt` asks crawlers to stay out. Remove that file if you want a public site indexed.

## Contributing

Open an issue or a pull request. Keep new lessons original, short, and linked to an official page. Do not paste the Book, Rust by Example, Rustlings, or the ANSSI guide. Do not add attack techniques, exploit steps, or malware. Secrets, passwords, and API keys stay out of commits.

`package.json` is `"private": true` so this app is not published to npm by accident.

## Licenses

The original notes and the app code are under the [MIT license](LICENSE).

The Rust Book is MIT OR Apache-2.0. Rust by Example, Rustlings, the standard library docs, the Cargo book, the reference, the Nomicon, and the other official books keep their own licenses. The ANSSI guide keeps its own license. This project links to them and does not vendor their text.
