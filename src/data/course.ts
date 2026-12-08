import { moreChapters, moreLessons } from "./rest.ts";

export type Choice = { id: string; label: string };

type ExerciseBase = { id: string; prompt: string; why: string };

export type Exercise =
  | (ExerciseBase & { kind: "choice" | "predict" | "spot"; options: Choice[]; answer: string; code?: string })
  | (ExerciseBase & { kind: "fill"; answer: string[]; placeholder?: string })
  | (ExerciseBase & { kind: "reorder"; lines: Choice[]; answer: string[] });

export type Puzzle = Exercise & { title: string };

export type Sample = { title: string; filename: string; body: string };

export type Lesson = {
  id: string;
  chapter: string;
  title: string;
  minutes: number;
  book: string;
  bookLabel: string;
  example?: string;
  exampleLabel?: string;
  also?: { href: string; label: string }[];
  practice?: string;
  summary: string[];
  samples: Sample[];
  security: string;
  exercises: Exercise[];
  puzzle: Puzzle;
};

export type Chapter = { id: string; title: string; book: string; blurb: string };

export type StageLink = { title: string; href: string; note: string };

export type Stage = {
  id: "start" | "grow" | "master";
  title: string;
  blurb: string;
  open: boolean;
  links: StageLink[];
};

const book = "https://doc.rust-lang.org/book";
const rbe = "https://doc.rust-lang.org/rust-by-example";

export const chapters: Chapter[] = [
  {
    id: "ch1",
    title: "Getting started",
    book: `${book}/ch01-00-getting-started.html`,
    blurb: "Install the official toolchain and run one program.",
  },
  {
    id: "ch2",
    title: "The guessing game",
    book: `${book}/ch02-00-guessing-game-tutorial.html`,
    blurb: "Read a line, reject a bad one, and decide what to do next.",
  },
  {
    id: "ch3",
    title: "Common concepts",
    book: `${book}/ch03-00-common-programming-concepts.html`,
    blurb: "Numbers that can overflow, and functions that report a result.",
  },
  {
    id: "ch4",
    title: "Ownership",
    book: `${book}/ch04-00-understanding-ownership.html`,
    blurb: "One owner for a value. A secret stays with that owner.",
  },
  ...moreChapters,
];

export const lessons: Lesson[] = [
  {
    id: "install",
    chapter: "ch1",
    title: "Install Rust the official way",
    minutes: 8,
    book: `${book}/ch01-01-installation.html`,
    bookLabel: "The Book, chapter 1.1",
    summary: [
      "Rust arrives through rustup, the official toolchain installer. On Windows the install page gives you rustup-init.exe. Run that, then open a new terminal so the new PATH is visible.",
      "Check the install with two commands: rustc --version and cargo --version. rustc is the compiler. cargo builds projects, fetches dependencies, and runs tests. You will live in cargo.",
    ],
    samples: [
      {
        title: "After a new terminal",
        filename: "terminal",
        body: "rustc --version\ncargo --version",
      },
    ],
    security:
      "Install only from https://rustup.rs or the link on the official book page. A compiler from a forum post, a zip, or a lookalike domain runs as you. If rustc is not found, the terminal is old: open a new one before you go hunting for another installer.",
    exercises: [
      {
        id: "install-where",
        kind: "choice",
        prompt: "Where do you get the toolchain?",
        options: [
          { id: "rustup", label: "rustup, from rustup.rs or the official book" },
          { id: "zip", label: "A rustc.exe attached to a blog post" },
          { id: "forum", label: "Whatever the first forum reply links" },
        ],
        answer: "rustup",
        why: "rustup is the official installer. A loose binary from a blog or a forum is someone else's program running under your account.",
      },
      {
        id: "install-version",
        kind: "fill",
        prompt: "Type the command that prints the compiler version.",
        placeholder: "command",
        answer: ["rustc --version", "rustc -V"],
        why: "rustc --version (or rustc -V) prints the compiler. cargo --version checks the build tool. You want both.",
      },
    ],
    puzzle: {
      id: "install-order",
      kind: "reorder",
      title: "Put the install in order",
      prompt: "Order the steps. The terminal you already had open does not see a new install.",
      lines: [
        { id: "page", label: "Open rustup.rs or the book’s install page" },
        { id: "run", label: "Run the installer that page gives you" },
        { id: "term", label: "Open a new terminal" },
        { id: "check", label: "Run rustc --version" },
      ],
      answer: ["page", "run", "term", "check"],
      why: "The official page, then its installer, then a new terminal, then rustc --version. The new terminal matters on Windows because the old one keeps the old PATH.",
    },
  },
  {
    id: "cargo",
    chapter: "ch1",
    title: "A project that says it is ready",
    minutes: 10,
    book: `${book}/ch01-03-hello-cargo.html`,
    bookLabel: "The Book, chapter 1.3",
    also: [{ href: `${book}/ch01-02-hello-world.html`, label: "The Book, chapter 1.2, Hello World" }],
    example: `${rbe}/hello/print.html`,
    exampleLabel: "Rust by Example: printing",
    practice: "Rustlings folder: intro",
    summary: [
      "cargo new agent-desk creates a project. The file that runs is src/main.rs. cargo run compiles it and starts it. You do not call rustc yourself once a project exists.",
      "println! is a macro. The ! is part of the name. The program below is the whole first agent: it starts, and it says so. A line that begins with // is a comment. The compiler ignores it.",
    ],
    samples: [
      {
        title: "src/main.rs",
        filename: "src/main.rs",
        body: `fn main() {
    // The agent announces that it started.
    println!("agent: ready");
}
`,
      },
    ],
    security:
      "cargo run builds the project in this folder, including every dependency Cargo.toml names. A study project starts with no dependencies. Add one only when a lesson names it, and read the crate name before you type it. A typo can be a different crate.",
    exercises: [
      {
        id: "cargo-print",
        kind: "predict",
        prompt: "What does the sample print?",
        options: [
          { id: "ready", label: "agent: ready" },
          { id: "main", label: "fn main()" },
          { id: "nothing", label: "Nothing. println needs a return value." },
        ],
        answer: "ready",
        why: "println! writes the text inside the quotes, then a newline. The output is agent: ready.",
      },
      {
        id: "cargo-cmd",
        kind: "choice",
        prompt: "You have a Cargo project. Which command builds it and runs it?",
        options: [
          { id: "run", label: "cargo run" },
          { id: "rustc", label: "rustc Cargo.toml" },
          { id: "new", label: "cargo new" },
        ],
        answer: "run",
        why: "cargo run compiles src/main.rs and runs the program. cargo new only creates a project. rustc is the compiler cargo calls for you.",
      },
    ],
    puzzle: {
      id: "cargo-bang",
      kind: "spot",
      title: "The missing bang",
      prompt: "This file does not compile. Which line do you change?",
      code: `fn main() {
    println("agent: ready");
}
`,
      options: [
        { id: "fn", label: "fn main()" },
        { id: "print", label: "println(\"agent: ready\")" },
      ],
      answer: "print",
      why: "The macro is println! with an exclamation mark. println without ! is not the print macro, so this program does not compile.",
    },
  },
  {
    id: "current",
    chapter: "ch1",
    title: "Stay on a current toolchain",
    minutes: 7,
    book: `${book}/ch01-01-installation.html#updating-and-uninstalling`,
    bookLabel: "The Book, chapter 1.1, updating",
    also: [{ href: "https://doc.rust-lang.org/edition-guide/", label: "The edition guide" }],
    summary: [
      "rustup update downloads the current stable compiler. rustup show tells you which toolchain is active. Run the update on this study machine when the stay-current card comes up. Compiler fixes ship that way.",
      "cargo new writes edition = \"2024\" into Cargo.toml on a current stable toolchain. An edition is a set of language defaults. Keep the year cargo wrote. If a future cargo writes a later year, trust the file.",
    ],
    samples: [
      {
        title: "Once in a while",
        filename: "terminal",
        body: "rustup update\nrustup show",
      },
      {
        title: "What cargo new writes",
        filename: "Cargo.toml",
        body: `[package]
name = "agent-desk"
version = "0.1.0"
edition = "2024"
`,
      },
    ],
    security:
      "An old compiler can miss fixes you would have had for free. Updating is the habit. Pinning a toolchain is a real tool for a release you must rebuild exactly. It is not a reason to ignore rustup update on the machine where you study.",
    exercises: [
      {
        id: "current-cmd",
        kind: "fill",
        prompt: "Type the command that updates the toolchain.",
        placeholder: "command",
        answer: ["rustup update"],
        why: "rustup update moves you to the current stable toolchain. rustup show only prints what you already have.",
      },
      {
        id: "current-edition",
        kind: "choice",
        prompt: "Cargo.toml says edition = \"2024\", and cargo new wrote it. What do you do?",
        options: [
          { id: "keep", label: "Keep it. cargo new knows the current edition." },
          { id: "old", label: "Change it to 2015 so every tutorial online still matches." },
          { id: "delete", label: "Delete the line. Rust will guess." },
        ],
        answer: "keep",
        why: "The edition in a new project is part of the toolchain you just installed. Leave it. The edition guide explains what an edition changes, when you care.",
      },
    ],
    puzzle: {
      id: "current-habit",
      kind: "choice",
      title: "The study machine",
      prompt: "Which habit belongs on this desk?",
      options: [
        { id: "update", label: "Run rustup update, then glance at the date" },
        { id: "never", label: "Never update, so nothing on the machine can change" },
        { id: "beta", label: "Switch the study toolchain to nightly and forget stable" },
      ],
      answer: "update",
      why: "rustup update is how compiler fixes reach you. Nightly is for unreleased features, and this desk stays on stable. The nightly book is the Unstable Book, in Master.",
    },
  },
  {
    id: "variables",
    chapter: "ch2",
    title: "A count that is allowed to change",
    minutes: 8,
    book: `${book}/ch03-01-variables-and-mutability.html`,
    bookLabel: "The Book, chapter 3.1",
    also: [{ href: `${book}/ch02-00-guessing-game-tutorial.html`, label: "The Book, chapter 2, the guessing game" }],
    example: `${rbe}/variable_bindings/mut.html`,
    exampleLabel: "Rust by Example: mutability",
    practice: "Rustlings folder: variables",
    summary: [
      "let binds a name. By default the binding cannot be assigned again. mut is the word that allows a later assignment. The guessing game uses this for the running tally of attempts.",
      "The sample is an agent counting turns. It starts at 0, adds 1, and reports the new count. Shadowing (writing let attempts = attempts + 1) is the other tool in the same chapter. This desk uses mut until that pattern earns its own exercise.",
    ],
    samples: [
      {
        title: "src/main.rs",
        filename: "src/main.rs",
        body: `fn main() {
    let mut attempts = 0;
    attempts = attempts + 1;
    println!("agent: attempt {attempts}");
}
`,
      },
    ],
    security:
      "mut is a small, visible promise: this binding will change. A count of attempts should be mut. A secret, a limit, or a command you already checked should not be mut unless a later line truly replaces it. The word makes the change easy to see in review.",
    exercises: [
      {
        id: "var-print",
        kind: "predict",
        prompt: "What does the sample print?",
        options: [
          { id: "one", label: "agent: attempt 1" },
          { id: "zero", label: "agent: attempt 0" },
          { id: "mut", label: "agent: attempt mut" },
        ],
        answer: "one",
        why: "attempts starts at 0, then becomes 1. The braces in the string insert the current value. The line is agent: attempt 1.",
      },
      {
        id: "var-spot",
        kind: "spot",
        prompt: "This does not compile. Which line do you change?",
        code: `fn main() {
    let attempts = 0;
    attempts = attempts + 1;
}
`,
        options: [
          { id: "let", label: "let attempts = 0" },
          { id: "set", label: "attempts = attempts + 1" },
        ],
        answer: "let",
        why: "The binding is immutable, so the second assignment is illegal. Add mut on the let: let mut attempts = 0.",
      },
    ],
    puzzle: {
      id: "var-word",
      kind: "fill",
      title: "Say it may change",
      prompt: "Fill in the missing word: let ____ attempts = 0;",
      placeholder: "word",
      answer: ["mut"],
      why: "mut is the word that allows a later assignment. Without it, attempts stays 0 forever and a second assignment does not compile.",
    },
  },
  {
    id: "input",
    chapter: "ch2",
    title: "A line from outside",
    minutes: 10,
    book: `${book}/ch02-00-guessing-game-tutorial.html`,
    bookLabel: "The Book, chapter 2",
    summary: [
      "std::io::stdin() reads what a person, a pipe, or another program sends. read_line appends those bytes to a String you already own. The String has to be mut because read_line writes into it.",
      "read_line returns a Result. The book uses expect so a failed read stops the program with a message. Stopping is the point: the agent does not continue as if a command arrived.",
    ],
    samples: [
      {
        title: "src/main.rs",
        filename: "src/main.rs",
        body: `use std::io;

fn main() {
    let mut line = String::new();
    io::stdin()
        .read_line(&mut line)
        .expect("failed to read line");
    println!("agent: raw input has {} bytes", line.len());
}
`,
      },
    ],
    security:
      "Text from stdin is untrusted. It is not config you wrote, and it is not a secret you should print back. expect is the beginner’s stop button: if the read fails, the program ends with a sentence instead of acting on an empty command. The Book returns to Result in chapter 9, where a program can refuse the line and keep running. That chapter is later on this path.",
    exercises: [
      {
        id: "input-expect",
        kind: "choice",
        prompt: "read_line fails and the chain ends in expect. What happens?",
        options: [
          { id: "stop", label: "The program stops and prints the expect message" },
          { id: "empty", label: "The program keeps going with an empty command" },
          { id: "zero", label: "The program treats the failure as the number 0" },
        ],
        answer: "stop",
        why: "expect on an error stops the program and prints your message. The agent does not invent a command that never arrived.",
      },
      {
        id: "input-method",
        kind: "fill",
        prompt: "What is the method that reads a line into the String? Type the method name only.",
        placeholder: "method",
        answer: ["read_line"],
        why: "read_line appends the next line to the String you pass with &mut. The String must already exist, and it must be mut.",
      },
    ],
    puzzle: {
      id: "input-trust",
      kind: "choice",
      title: "Where the line came from",
      prompt: "The agent reads a line with stdin. What is that line?",
      options: [
        { id: "untrusted", label: "Untrusted input. Check it before you act on it." },
        { id: "trusted", label: "Trusted config. The operating system already verified it." },
        { id: "secret", label: "A secret. Print it so the log has a copy." },
      ],
      answer: "untrusted",
      why: "stdin is just bytes from outside the program. Parse them, and refuse what you do not understand. Do not write them into a log just because they arrived.",
    },
  },
  {
    id: "parse",
    chapter: "ch2",
    title: "Turn the line into a number",
    minutes: 10,
    book: `${book}/ch02-00-guessing-game-tutorial.html`,
    bookLabel: "The Book, chapter 2",
    summary: [
      "read_line keeps the newline. The person typed 42 and pressed Enter, so the String looks like 42 plus a newline. parse will not accept the newline as part of an i32.",
      "trim removes the newline and any surrounding spaces. parse then tries to build an i32. expect stops the program if the text is not a whole number. The agent reports the number it actually understood, not the raw line.",
    ],
    samples: [
      {
        title: "src/main.rs",
        filename: "src/main.rs",
        body: `use std::io;

fn main() {
    let mut line = String::new();
    io::stdin()
        .read_line(&mut line)
        .expect("failed to read line");
    let guess: i32 = line.trim().parse().expect("type a whole number");
    println!("agent: heard {guess}");
}
`,
      },
    ],
    security:
      "trim and parse are the gate. A line that is not a number never becomes a guess. expect is blunt: bad input ends the program. That is safer than guessing a default. You will later match on the Result and answer with “refused” without crashing. Not yet.",
    exercises: [
      {
        id: "parse-heard",
        kind: "predict",
        prompt: "The person types 42 and presses Enter. The sample uses trim and parse. What does it print?",
        options: [
          { id: "heard", label: "agent: heard 42" },
          { id: "bytes", label: "agent: heard 3" },
          { id: "blank", label: "agent: heard" },
        ],
        answer: "heard",
        why: "trim drops the newline, parse builds the i32 42, and the print is agent: heard 42. The newline is not part of the number.",
      },
      {
        id: "parse-spot",
        kind: "spot",
        prompt: "The person types 42 and presses Enter. This panics. Which line do you change?",
        code: `let guess: i32 = line.parse().expect("type a whole number");
`,
        options: [
          { id: "parse", label: "line.parse()" },
          { id: "expect", label: "expect(\"type a whole number\")" },
          { id: "type", label: "let guess: i32" },
        ],
        answer: "parse",
        why: "The String still contains the newline, so parse fails. Call trim first: line.trim().parse(). The type i32 and the expect message are already right.",
      },
    ],
    puzzle: {
      id: "parse-trim",
      kind: "fill",
      title: "The newline trap",
      prompt: "Fill in the method that removes the newline and surrounding spaces: line.____().parse()",
      placeholder: "method",
      answer: ["trim"],
      why: "trim borrows the text and returns it without leading or trailing whitespace, including the newline read_line kept. parse then sees 42, not 42 plus Enter.",
    },
  },
  {
    id: "compare",
    chapter: "ch2",
    title: "Decide, then repeat",
    minutes: 12,
    book: `${book}/ch02-00-guessing-game-tutorial.html`,
    bookLabel: "The Book, chapter 2",
    also: [{ href: `${book}/ch03-05-control-flow.html`, label: "The Book, chapter 3.5, control flow" }],
    example: `${rbe}/flow_control/match.html`,
    exampleLabel: "Rust by Example: match",
    summary: [
      "cmp compares two numbers and returns an Ordering: Less, Greater, or Equal. match must name every variant. The compiler refuses a decision that forgot Equal.",
      "loop repeats until break. The sample is a tiny agent with a fixed secret. It does not print the secret. It says too small or equal. A real guessing game reads a new guess each turn. The shape of the decision is the same.",
    ],
    samples: [
      {
        title: "src/main.rs",
        filename: "src/main.rs",
        body: `use std::cmp::Ordering;

fn main() {
    let secret = 3;
    let mut guess = 1;
    loop {
        match guess.cmp(&secret) {
            Ordering::Less => {
                println!("too small");
                guess += 1;
            }
            Ordering::Greater => println!("too big"),
            Ordering::Equal => {
                println!("agent: equal");
                break;
            }
        }
    }
}
`,
      },
    ],
    security:
      "The reply is a hint, not the secret. too small and too big reveal something, and a guessing game does that on purpose. A secret you must keep, such as a key, does not get a println. Compare it, then say equal or refused. The value stays in the binding.",
    exercises: [
      {
        id: "compare-out",
        kind: "predict",
        prompt: "What does the sample print? secret is 3 and guess starts at 1.",
        options: [
          { id: "two", label: "too small, too small, then agent: equal" },
          { id: "one", label: "too small, then agent: equal" },
          { id: "big", label: "too big, then agent: equal" },
        ],
        answer: "two",
        why: "Guess 1 and guess 2 are less than 3, so too small prints twice. Guess 3 matches Equal, prints agent: equal, and break ends the loop.",
      },
      {
        id: "compare-arm",
        kind: "choice",
        prompt: "You delete the Ordering::Equal arm. What does the compiler do?",
        options: [
          { id: "refuse", label: "It refuses to compile. match must cover every variant." },
          { id: "skip", label: "It skips that case at runtime and keeps looping." },
          { id: "equal", label: "It treats a missing arm as Equal." },
        ],
        answer: "refuse",
        why: "match is exhaustive. Less, Greater, and Equal all exist, so all three arms must be written. A forgotten Equal is a compile error, not a silent fall-through.",
      },
    ],
    puzzle: {
      id: "compare-order",
      kind: "reorder",
      title: "Order one turn",
      prompt: "Put one turn of the game in order.",
      lines: [
        { id: "secret", label: "Keep the secret in a binding" },
        { id: "read", label: "Read a line and parse a number" },
        { id: "cmp", label: "Match the guess against the secret" },
        { id: "stop", label: "Break when they are equal" },
      ],
      answer: ["secret", "read", "cmp", "stop"],
      why: "The secret exists first. Then a line becomes a number. Then match decides. Equal is the arm that breaks. The secret is never the thing you print.",
    },
  },
  {
    id: "overflow",
    chapter: "ch3",
    title: "A count that must not wrap",
    minutes: 10,
    book: `${book}/ch03-02-data-types.html`,
    bookLabel: "The Book, chapter 3.2",
    example: `${rbe}/primitives.html`,
    exampleLabel: "Rust by Example: primitives",
    practice: "Rustlings folder: primitive_types",
    summary: [
      "Integers have a fixed size. A u8 holds 0 through 255. Adding past the end is overflow. In a debug build, Rust panics. In a release build, the same + wraps: 250 + 10 becomes 4, because 260 does not fit and the extra bits are discarded.",
      "checked_add returns an Option. Some(n) means the sum fits. None means it does not. The sample is an agent counting used slots. It refuses a count that would wrap, instead of storing a tiny number and believing the buffer still has room.",
    ],
    samples: [
      {
        title: "src/main.rs",
        filename: "src/main.rs",
        body: `fn main() {
    let used: u8 = 250;
    match used.checked_add(10) {
        Some(n) => println!("agent: count {n}"),
        None => println!("agent: count would overflow"),
    }
}
`,
      },
    ],
    security:
      "A wrapped length is a classic way for a “full” buffer to look empty. Debug builds hide it by panicking. Release builds do not. When the number comes from outside, or it measures a size, use checked_add and handle None. Do not ship used + 10 for that job.",
    exercises: [
      {
        id: "over-out",
        kind: "predict",
        prompt: "What does the sample print?",
        options: [
          { id: "none", label: "agent: count would overflow" },
          { id: "four", label: "agent: count 4" },
          { id: "sixty", label: "agent: count 260" },
        ],
        answer: "none",
        why: "250 + 10 does not fit in a u8. checked_add returns None, and the match prints agent: count would overflow. It does not print 4 or 260.",
      },
      {
        id: "over-max",
        kind: "choice",
        prompt: "What is the largest value a u8 can hold?",
        options: [
          { id: "255", label: "255" },
          { id: "256", label: "256" },
          { id: "128", label: "127" },
        ],
        answer: "255",
        why: "A u8 is eight bits: 0 through 255. 256 is the first value that does not fit. 127 is the largest i8, a signed eight-bit number.",
      },
    ],
    puzzle: {
      id: "over-spot",
      kind: "spot",
      title: "The count that wraps",
      prompt: "used is a u8 near the top of the range. Which line can panic in debug and wrap in release?",
      code: `fn main() {
    let used: u8 = 250;
    let next = used + 10;
    println!("agent: count {next}");
}
`,
      options: [
        { id: "used", label: "let used: u8 = 250" },
        { id: "add", label: "let next = used + 10" },
        { id: "print", label: "println!(\"agent: count {next}\")" },
      ],
      answer: "add",
      why: "The + is the overflow. Debug panics. Release wraps 260 down to 4 and the print would show that 4. Replace it with checked_add and a match on None.",
    },
  },
  {
    id: "functions",
    chapter: "ch3",
    title: "A function that reports",
    minutes: 10,
    book: `${book}/ch03-03-how-functions-work.html`,
    bookLabel: "The Book, chapter 3.3",
    example: `${rbe}/fn.html`,
    exampleLabel: "Rust by Example: functions",
    practice: "Rustlings folder: functions",
    summary: [
      "fn names a function. Parameters have types. The last expression, with no semicolon, is the return value. A semicolon turns that expression into a statement that returns nothing, the unit type ().",
      "The sample is an agent reporting one tool. The & in &str means the function borrows the name. It does not take ownership. Chapter 4 is where that & gets a full explanation. For now, read it as: the caller keeps the text.",
    ],
    samples: [
      {
        title: "src/main.rs",
        filename: "src/main.rs",
        body: `fn report(tool: &str, ok: bool) {
    if ok {
        println!("agent: {tool} ok");
    } else {
        println!("agent: {tool} refused");
    }
}

fn main() {
    report("status", true);
}
`,
      },
    ],
    security:
      "ok is a decision you already made. report only prints it. The function does not re-read stdin, and it does not print a secret that was never passed in. Keep the check in the caller: parse, then decide, then report the decision. A tool name is fine to print. A key is not.",
    exercises: [
      {
        id: "fn-out",
        kind: "predict",
        prompt: "What does the sample print?",
        options: [
          { id: "ok", label: "agent: status ok" },
          { id: "refused", label: "agent: status refused" },
          { id: "true", label: "agent: true" },
        ],
        answer: "ok",
        why: "report receives the tool name status and ok = true, so the if branch prints agent: status ok.",
      },
      {
        id: "fn-semi",
        kind: "spot",
        prompt: "This function promises an i32 and does not compile. Which line do you change?",
        code: `fn double(n: i32) -> i32 {
    n * 2;
}
`,
        options: [
          { id: "sig", label: "fn double(n: i32) -> i32" },
          { id: "body", label: "n * 2;" },
        ],
        answer: "body",
        why: "The semicolon makes the body return (), and () is not an i32. Delete the semicolon so n * 2 is the return value: n * 2",
      },
    ],
    puzzle: {
      id: "fn-arrow",
      kind: "fill",
      title: "The return arrow",
      prompt: "A function that returns an i32 needs this between the parameters and the body. Type it with the arrow.",
      placeholder: "-> ...",
      answer: ["-> i32", "->i32"],
      why: "-> i32 is the return type. The body then ends with an i32 expression and no semicolon. Without the arrow, the function returns ().",
    },
  },
  {
    id: "ownership",
    chapter: "ch4",
    title: "Every value has one owner",
    minutes: 10,
    book: `${book}/ch04-01-what-is-ownership.html`,
    bookLabel: "The Book, chapter 4.1",
    example: `${rbe}/scope.html`,
    exampleLabel: "Rust by Example: scope",
    practice: "Rustlings folder: move_semantics",
    summary: [
      "The Book’s three rules: each value has an owner, there is only one owner at a time, and when the owner goes out of scope the value is dropped. You do not call free.",
      "A String owns its characters on the heap. An i32 is just the bits. When you write let b = a for an i32, both names still work, because i32 is Copy. The same line with a String moves. The sample’s message dies at the end of the inner block. After that brace, the name is gone.",
    ],
    samples: [
      {
        title: "src/main.rs",
        filename: "src/main.rs",
        body: `fn main() {
    {
        let message = String::from("run status");
        println!("agent: {message}");
    } // message is dropped here
}
`,
      },
    ],
    security:
      "Drop is what deletes a secret when its owner ends. You do not keep a second name “just in case” unless you mean to. A short scope around a secret means the value is gone when the block ends. Copy types such as i32 do not give you that cleanup story, because assignment duplicates the bits.",
    exercises: [
      {
        id: "own-drop",
        kind: "choice",
        prompt: "The owner of a String reaches the end of its scope. What happens?",
        options: [
          { id: "drop", label: "Rust drops the String. You do not call free." },
          { id: "leak", label: "The characters stay allocated until the computer restarts." },
          { id: "free", label: "You must call free(message) or the book is wrong." },
        ],
        answer: "drop",
        why: "When the owner goes out of scope, Rust drops the value and frees the heap buffer. There is no free call in the program.",
      },
      {
        id: "own-copy",
        kind: "choice",
        prompt: "You write let b = a. For which type is a still usable on the next line?",
        options: [
          { id: "i32", label: "i32" },
          { id: "string", label: "String" },
        ],
        answer: "i32",
        why: "i32 is Copy, so assignment duplicates the bits and a remains usable. String is not Copy. Assignment moves it, and a cannot be used again.",
      },
    ],
    puzzle: {
      id: "own-rules",
      kind: "reorder",
      title: "The three rules",
      prompt: "Put the ownership rules in the order the Book states them.",
      lines: [
        { id: "one", label: "Each value has an owner" },
        { id: "only", label: "There is only one owner at a time" },
        { id: "drop", label: "When the owner goes out of scope, the value is dropped" },
      ],
      answer: ["one", "only", "drop"],
      why: "Owner, then exactly one owner, then drop at the end of the scope. That is the whole model this chapter builds on.",
    },
  },
  {
    id: "moves",
    chapter: "ch4",
    title: "A secret with one owner",
    minutes: 12,
    book: `${book}/ch04-01-what-is-ownership.html`,
    bookLabel: "The Book, chapter 4.1",
    example: `${rbe}/scope/move.html`,
    exampleLabel: "Rust by Example: move",
    practice: "Rustlings folder: move_semantics",
    summary: [
      "Passing a String to a function moves it, unless the function asks for a borrow. After the move, the caller’s name is empty. The sample function hold owns the secret and prints how many characters it has. It does not print the characters.",
      "sk-demo-only is a fake value so the shape is obvious. clone makes a second String with the same characters. That second String is a second secret. Printing it writes the secret out.",
    ],
    samples: [
      {
        title: "src/main.rs",
        filename: "src/main.rs",
        body: `fn hold(secret: String) {
    println!("agent: secret has {} chars", secret.len());
}

fn main() {
    let secret = String::from("sk-demo-only");
    hold(secret);
}
`,
      },
    ],
    security:
      "One owner means one place that can print the secret. hold prints the length, which is not the secret. After the move, main cannot print it either: the name was moved. clone undoes that protection on purpose. Do not clone a secret so a log line can have its own copy.",
    exercises: [
      {
        id: "move-len",
        kind: "predict",
        prompt: "What does the sample print? The fake secret is sk-demo-only.",
        options: [
          { id: "twelve", label: "agent: secret has 12 chars" },
          { id: "text", label: "agent: secret has sk-demo-only chars" },
          { id: "moved", label: "It does not compile, because hold moves secret." },
        ],
        answer: "twelve",
        why: "sk-demo-only is 12 characters. hold owns the String and prints the length. The move is allowed because main does not use secret again.",
      },
      {
        id: "move-spot",
        kind: "spot",
        prompt: "This does not compile. Which line is the one the compiler rejects?",
        code: `fn main() {
    let secret = String::from("sk-demo-only");
    hold(secret);
    println!("{secret}");
}
`,
        options: [
          { id: "let", label: "let secret = String::from(...)" },
          { id: "hold", label: "hold(secret)" },
          { id: "print", label: "println!(\"{secret}\")" },
        ],
        answer: "print",
        why: "hold(secret) moves the String. The println tries to use a name that no longer owns it, so that line does not compile. Print the length inside hold, or borrow instead of moving.",
      },
    ],
    puzzle: {
      id: "move-leak",
      kind: "spot",
      title: "The second copy",
      prompt: "This compiles. Which line writes the secret out?",
      code: `fn main() {
    let secret = String::from("sk-demo-only");
    let copy = secret.clone();
    println!("agent: {copy}");
}
`,
      options: [
        { id: "let", label: "let secret = String::from(...)" },
        { id: "clone", label: "let copy = secret.clone()" },
        { id: "print", label: "println!(\"agent: {copy}\")" },
      ],
      answer: "print",
      why: "clone makes a second secret, and println writes those characters to the output. Print copy.len() if you need a trace, and skip the clone when one owner is enough.",
    },
  },
  {
    id: "borrows",
    chapter: "ch4",
    title: "Borrow the secret, then a slice of a command",
    minutes: 12,
    book: `${book}/ch04-02-references-and-borrowing.html`,
    bookLabel: "The Book, chapter 4.2",
    also: [{ href: `${book}/ch04-03-slices.html`, label: "The Book, chapter 4.3, slices" }],
    example: `${rbe}/scope/borrow.html`,
    exampleLabel: "Rust by Example: borrowing",
    practice: "Rustlings folders: move_semantics, then slices",
    summary: [
      "A reference borrows. &secret lets peek look at the String without taking ownership. After peek returns, main still owns the secret and can print the length again. One &mut at a time, and no other borrow while that &mut is still used.",
      "A &str is a borrowed view of text. command takes a view, trims whitespace, and returns another view. It does not allocate a second String and it does not own the command. The caller still owns the original text.",
    ],
    samples: [
      {
        title: "Borrow",
        filename: "src/main.rs",
        body: `fn peek(secret: &String) {
    println!("agent: still one owner, {} chars", secret.len());
}

fn main() {
    let secret = String::from("sk-demo-only");
    peek(&secret);
    println!("agent: owner still has {} chars", secret.len());
}
`,
      },
      {
        title: "A slice of the line",
        filename: "src/main.rs",
        body: `fn command(line: &str) -> &str {
    line.trim()
}

fn main() {
    let word = command("  status\\n");
    println!("agent: {word}");
}
`,
      },
    ],
    security:
      "A tool that only needs to look should take a borrow, not a String. The owner keeps the secret. The tool sees the length, or a trimmed command word, and cannot store a private copy unless it asks for one. An exclusive &mut is how you change a buffer without a second writer doing it at the same time. That rule is also what keeps a data race out of safe Rust.",
    exercises: [
      {
        id: "bor-out",
        kind: "predict",
        prompt: "What does the borrow sample print?",
        options: [
          { id: "both", label: "Two lines, each saying 12 chars. main still owns the secret." },
          { id: "one", label: "One line. The second println does not compile." },
          { id: "text", label: "agent: sk-demo-only" },
        ],
        answer: "both",
        why: "peek borrows with &secret, so main keeps ownership. Both prints run, and each reports 12 characters. The secret’s text is not printed.",
      },
      {
        id: "bor-amp",
        kind: "choice",
        prompt: "What does the & in peek(secret: &String) mean?",
        options: [
          { id: "borrow", label: "The function borrows the String. The caller keeps ownership." },
          { id: "copy", label: "The function receives a full copy of the characters." },
          { id: "mut", label: "The function may change the String, and so may the caller, at the same time." },
        ],
        answer: "borrow",
        why: "&String is a shared borrow. peek can read the String. main still owns it. A shared borrow is not a clone, and it is not a second writer.",
      },
    ],
    puzzle: {
      id: "bor-alive",
      kind: "spot",
      title: "The borrow that is still alive",
      prompt: "This does not compile. Which line borrows note while edit still needs it?",
      code: `fn main() {
    let mut note = String::from("status");
    let edit = &mut note;
    println!("{note}");
    edit.push_str(" ok");
}
`,
      options: [
        { id: "let", label: "let mut note = String::from(\"status\")" },
        { id: "edit", label: "let edit = &mut note" },
        { id: "print", label: "println!(\"{note}\")" },
      ],
      answer: "print",
      why: "edit is a mutable borrow, and push_str uses it after the print. The println borrows note in the middle of that. Finish the edit, then print. One writer at a time.",
    },
  },
  ...moreLessons,
];

export const stages: Stage[] = [
  {
    id: "start",
    title: "Start",
    blurb: "The official map begins here. This desk teaches the Book from installation through a small message loop, with drills in the shape of Rust by Example and Rustlings.",
    open: true,
    links: [
      { title: "The Book", href: `${book}/`, note: "The path this desk follows" },
      { title: "Rust by Example", href: `${rbe}/`, note: "Short programs, little prose" },
      { title: "Rustlings", href: "https://github.com/rust-lang/rustlings/", note: "Terminal drills, after rustup" },
      { title: "Learn Rust", href: "https://www.rust-lang.org/learn", note: "The official map, in English" },
    ],
  },
  {
    id: "grow",
    title: "Grow",
    blurb: "The docs you use after the Book. Each link has a short lesson on this desk.",
    open: true,
    links: [
      { title: "The standard library", href: "https://doc.rust-lang.org/std/", note: "The APIs you call" },
      { title: "The edition guide", href: "https://doc.rust-lang.org/edition-guide/", note: "What an edition changes" },
      { title: "The Cargo book", href: "https://doc.rust-lang.org/cargo/", note: "Packages, dependencies, builds" },
      { title: "The rustdoc book", href: "https://doc.rust-lang.org/rustdoc/", note: "Docs for a crate you publish" },
      { title: "The rustc book", href: "https://doc.rust-lang.org/rustc/", note: "Compiler flags" },
      { title: "Compiler error index", href: "https://doc.rust-lang.org/error-index.html", note: "What an error code means" },
      { title: "Command-line book", href: "https://rust-cli.github.io/book/", note: "Small tools" },
      { title: "Embedded book", href: "https://doc.rust-lang.org/embedded-book/", note: "Microcontrollers" },
      {
        title: "Secure Rust Guidelines",
        href: "https://anssi-fr.github.io/rust-guide/",
        note: "ANSSI. Their introduction says this is not a beginner course.",
      },
      { title: "RustSec", href: "https://rustsec.org", note: "Advisories for crates. The stay-current card points here." },
    ],
  },
  {
    id: "master",
    title: "Master",
    blurb: "The reference, unsafe, and nightly. Short lessons, then the official books when you need the exact wording.",
    open: true,
    links: [
      { title: "The Reference", href: "https://doc.rust-lang.org/reference/", note: "Detailed, not a tutorial" },
      { title: "The Rustonomicon", href: "https://doc.rust-lang.org/nomicon/", note: "Unsafe Rust" },
      { title: "The Unstable Book", href: "https://doc.rust-lang.org/nightly/unstable-book/", note: "Nightly-only features" },
    ],
  },
];

export const lessonById = new Map(lessons.map((lesson) => [lesson.id, lesson]));

export function promptFor(id: string) {
  const index = lessons.findIndex((lesson) => lesson.id === id);
  const lesson = lessons[index];
  if (!lesson) return "";
  const chapter = chapters.find((item) => item.id === lesson.chapter);
  const earlier = lessons.slice(0, index).map((item) => item.title).join("; ");
  const samples = lesson.samples.map((sample) => `Example (${sample.filename}, ${sample.title}):\n${sample.body}`).join("\n\n");
  return [
    `Already studied: ${earlier || "nothing yet"}`,
    `Chapter: ${chapter?.title ?? lesson.chapter}`,
    `Title: ${lesson.title}`,
    `Official page: ${lesson.book}`,
    "",
    ...lesson.summary,
    "",
    "Security lens:",
    lesson.security,
    "",
    samples,
  ].join("\n");
}
