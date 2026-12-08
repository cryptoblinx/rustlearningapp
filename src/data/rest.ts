import type { Chapter, Lesson } from "./course.ts";

const book = "https://doc.rust-lang.org/book";
const rbe = "https://doc.rust-lang.org/rust-by-example";

export const moreChapters: Chapter[] = [
  { id: "ch5", title: "Structs", book: `${book}/ch05-00-structs.html`, blurb: "A named group of fields. A message owns its text." },
  { id: "ch6", title: "Enums", book: `${book}/ch06-00-enums.html`, blurb: "One value, several shapes. A tool is a closed list." },
  { id: "ch7", title: "Modules", book: `${book}/ch07-00-managing-growing-projects-with-packages-crates-and-modules.html`, blurb: "Privacy is the default. You mark what other code may call." },
  { id: "ch8", title: "Collections", book: `${book}/ch08-00-common-collections.html`, blurb: "A list of allowed names. Anything else is refused." },
  { id: "ch9", title: "Error handling", book: `${book}/ch09-00-error-handling.html`, blurb: "Result lets the agent refuse a bad line and keep running." },
  { id: "ch10", title: "Traits and lifetimes", book: `${book}/ch10-00-generics.html`, blurb: "Shared behavior, and how long a borrow is allowed to live." },
  { id: "ch11", title: "Tests", book: `${book}/ch11-00-testing.html`, blurb: "A test that a bad line is rejected." },
  { id: "ch13", title: "Iterators", book: `${book}/ch13-00-functional-features.html`, blurb: "Walk a list and keep only the names you trust." },
  { id: "ch14", title: "Dependencies", book: `${book}/ch14-00-more-about-cargo.html`, blurb: "A crate is code you did not write. Read its name." },
  { id: "ch15", title: "Smart pointers", book: `${book}/ch15-00-smart-pointers.html`, blurb: "Box is still one owner. Shared owners are a choice." },
  { id: "ch16", title: "Threads", book: `${book}/ch16-00-concurrency.html`, blurb: "A worker thread gets what you move in. The secret goes with it." },
  { id: "ch19", title: "The unsafe door", book: `${book}/ch19-01-unsafe-rust.html`, blurb: "Safe Rust is the default. Unsafe is a reviewed exception." },
  { id: "ch20", title: "A loop of messages", book: `${book}/ch20-00-final-project-a-web-server.html`, blurb: "A server is a loop. Each line is untrusted." },
  { id: "grow", title: "Grow", book: "https://www.rust-lang.org/learn", blurb: "The docs you use after the Book: the library, Cargo, errors, and advisories." },
  { id: "master", title: "Master", book: "https://www.rust-lang.org/learn", blurb: "The reference, unsafe, and nightly. Read them when the safe language is ordinary." },
];

export const moreLessons: Lesson[] = [
  {
    id: "struct-message",
    chapter: "ch5",
    title: "A message with fields",
    minutes: 10,
    book: `${book}/ch05-01-defining-structs.html`,
    bookLabel: "The Book, chapter 5.1",
    example: `${rbe}/custom_types/structs.html`,
    exampleLabel: "Rust by Example: structs",
    summary: [
      "A struct names the pieces of one value. The sample is a message an agent might hold: who spoke, and the text they sent. The struct owns both Strings. When the message is dropped, both fields go with it.",
      "You build one with the field names. The print uses the role and the length of the text. The characters of the text are not the thing you log.",
    ],
    samples: [{
      title: "src/main.rs",
      filename: "src/main.rs",
      body: `struct Message {
    role: String,
    text: String,
}

fn main() {
    let note = Message {
        role: String::from("user"),
        text: String::from("status"),
    };
    println!("agent: {} says {} chars", note.role, note.text.len());
}
`,
    }],
    security: "A field is still data you own. If text ever holds a key, print the length or a fixed word, not the field. Debug printing a whole struct will print every field. Do not derive Debug on a struct that stores a secret, or do not log that Debug output.",
    exercises: [
      {
        id: "struct-out",
        kind: "predict",
        prompt: "What does the sample print? The text is the word status.",
        options: [
          { id: "len", label: "agent: user says 6 chars" },
          { id: "text", label: "agent: user says status" },
          { id: "role", label: "agent: status says 4 chars" },
        ],
        answer: "len",
        why: "role is user. text is status, which has 6 characters. The program prints the length, so the line is agent: user says 6 chars.",
      },
      {
        id: "struct-own",
        kind: "choice",
        prompt: "Who owns the text inside note?",
        options: [
          { id: "msg", label: "The Message. Dropping note drops the text." },
          { id: "main", label: "main keeps a second owner of the same text." },
          { id: "log", label: "println takes ownership and stores the text in the log." },
        ],
        answer: "msg",
        why: "The fields are part of the struct value. note is the owner. When note goes out of scope, role and text are dropped with it.",
      },
    ],
    puzzle: {
      id: "struct-debug",
      kind: "choice",
      title: "Do not log the whole struct",
      prompt: "Message has a field named secret. Which habit fits this desk?",
      options: [
        { id: "len", label: "Print secret.len(), or do not log that field." },
        { id: "dbg", label: "println!(\"{secret:?}\") so the log has a copy." },
        { id: "clone", label: "Clone secret into a second field named log." },
      ],
      answer: "len",
      why: "A secret field is still one owner’s data. Formatting it into a log makes another copy outside the program. Length is enough to see that a value arrived.",
    },
  },
  {
    id: "tool-enum",
    chapter: "ch6",
    title: "A tool is a closed list",
    minutes: 10,
    book: `${book}/ch06-01-defining-an-enum.html`,
    bookLabel: "The Book, chapter 6.1",
    example: `${rbe}/custom_types/enum.html`,
    exampleLabel: "Rust by Example: enums",
    summary: [
      "An enum is one value that can be one of a fixed set of shapes. The sample’s tool is either Status or Stop. match must name both. A new shape does not appear at runtime from a string unless you write the code that builds it.",
      "This is the allowlist as a type. A String can hold any characters. An enum cannot. You parse the outside world into the enum, and you refuse the strings that do not fit.",
    ],
    samples: [{
      title: "src/main.rs",
      filename: "src/main.rs",
      body: `enum Tool {
    Status,
    Stop,
}

fn report(tool: Tool) {
    match tool {
        Tool::Status => println!("agent: status ok"),
        Tool::Stop => println!("agent: stop"),
    }
}

fn main() {
    report(Tool::Status);
}
`,
    }],
    security: "Parse untrusted text into the enum at the edge. After that, the rest of the program matches on Tool and cannot be talked into a third command. A raw String passed down into a shell is the opposite habit.",
    exercises: [
      {
        id: "enum-out",
        kind: "predict",
        prompt: "What does the sample print?",
        options: [
          { id: "ok", label: "agent: status ok" },
          { id: "stop", label: "agent: stop" },
          { id: "both", label: "Both lines" },
        ],
        answer: "ok",
        why: "main calls report with Tool::Status. That arm prints agent: status ok. Stop is not used.",
      },
      {
        id: "enum-match",
        kind: "choice",
        prompt: "You delete the Tool::Stop arm. What happens?",
        options: [
          { id: "compile", label: "The program does not compile. match must cover every variant." },
          { id: "skip", label: "Stop is ignored at runtime." },
          { id: "string", label: "The compiler turns the missing arm into an empty string." },
        ],
        answer: "compile",
        why: "match is exhaustive. Status and Stop both exist, so both arms must be written. A forgotten command is a compile error, which is what you want from a closed list.",
      },
    ],
    puzzle: {
      id: "enum-edge",
      kind: "choice",
      title: "Where the string stops",
      prompt: "A user sends the text \"status\". Where should that String become a Tool?",
      options: [
        { id: "edge", label: "At the edge, before the rest of the agent runs." },
        { id: "shell", label: "Inside the shell command, still as text." },
        { id: "log", label: "Never. Keep the raw text and log it on every call." },
      ],
      answer: "edge",
      why: "The enum is the checked form. Build it once, where the input arrives. After that, match handles Status and Stop, and everything else was already refused.",
    },
  },
  {
    id: "modules",
    chapter: "ch7",
    title: "Private unless you say pub",
    minutes: 8,
    book: `${book}/ch07-03-paths-for-referring-to-an-item-in-the-module-tree.html`,
    bookLabel: "The Book, chapter 7.3",
    example: `${rbe}/mod.html`,
    exampleLabel: "Rust by Example: modules",
    summary: [
      "A module is a privacy boundary. Items are private to the parent module unless you write pub. The sample hides the agent’s ready function behind mod agent and then marks it pub so main may call it.",
      "Privacy is not encryption. It stops other Rust code in the crate from calling a function. It does not hide a value that you already printed.",
    ],
    samples: [{
      title: "src/main.rs",
      filename: "src/main.rs",
      body: `mod agent {
    pub fn ready() {
        println!("agent: ready");
    }
}

fn main() {
    agent::ready();
}
`,
    }],
    security: "Keep helpers that touch a secret private. Publish the function that reports a decision, not the function that returns the secret String. pub is a promise that callers outside the module may use that item.",
    exercises: [
      {
        id: "mod-out",
        kind: "predict",
        prompt: "What does the sample print?",
        options: [
          { id: "ready", label: "agent: ready" },
          { id: "mod", label: "mod agent" },
          { id: "nothing", label: "Nothing. pub functions do not run." },
        ],
        answer: "ready",
        why: "main calls agent::ready(), and that function prints agent: ready.",
      },
      {
        id: "mod-spot",
        kind: "spot",
        prompt: "main cannot call this. Which line do you change?",
        code: `mod agent {
    fn ready() {
        println!("agent: ready");
    }
}
`,
        options: [
          { id: "fn", label: "fn ready()" },
          { id: "print", label: "println!(\"agent: ready\")" },
        ],
        answer: "fn",
        why: "ready is private. Add pub: pub fn ready(). The print is already fine. Privacy is the default.",
      },
    ],
    puzzle: {
      id: "mod-secret",
      kind: "choice",
      title: "What you publish",
      prompt: "A module holds a secret and a function that returns it. What do you mark pub?",
      options: [
        { id: "report", label: "A function that reports ok or refused, not the secret." },
        { id: "secret", label: "The secret String, so every module can log it." },
        { id: "both", label: "Both. pub is only documentation." },
      ],
      answer: "report",
      why: "pub lets other code in the crate call the item. Publish the decision. Leave the secret private to the module that owns it.",
    },
  },
  {
    id: "allowlist",
    chapter: "ch8",
    title: "A list of names you accept",
    minutes: 10,
    book: `${book}/ch08-01-vectors.html`,
    bookLabel: "The Book, chapter 8.1",
    example: `${rbe}/std/vec.html`,
    exampleLabel: "Rust by Example: vectors",
    summary: [
      "A Vec grows. Here it holds the only tool names the agent accepts. contains asks whether the name is already in that list. The sample’s name is status, so the agent accepts it.",
      "The list is the policy. A name that is not on it takes the other branch and is refused. The refused name is not printed.",
    ],
    samples: [{
      title: "src/main.rs",
      filename: "src/main.rs",
      body: `fn main() {
    let tools = vec!["status", "stop"];
    let name = "status";
    if tools.contains(&name) {
        println!("agent: {name} ok");
    } else {
        println!("agent: refused");
    }
}
`,
    }],
    security: "An allowlist is smaller than a denylist. You name what you accept. A string that fails the check must not be interpolated into a shell command, a path, or a log line that you later treat as code.",
    exercises: [
      {
        id: "vec-out",
        kind: "predict",
        prompt: "What does the sample print?",
        options: [
          { id: "ok", label: "agent: status ok" },
          { id: "refused", label: "agent: refused" },
          { id: "stop", label: "agent: stop ok" },
        ],
        answer: "ok",
        why: "status is in the vector, so contains is true and the program prints agent: status ok.",
      },
      {
        id: "vec-miss",
        kind: "choice",
        prompt: "name is \"drop\" and the vector is still status and stop. Which line runs?",
        options: [
          { id: "else", label: "println!(\"agent: refused\")" },
          { id: "ok", label: "println!(\"agent: {name} ok\")" },
          { id: "panic", label: "The program panics because drop is a keyword." },
        ],
        answer: "else",
        why: "contains is false. The else branch prints agent: refused. The word drop is just a string here. It is not executed.",
      },
    ],
    puzzle: {
      id: "vec-policy",
      kind: "reorder",
      title: "Check, then act",
      prompt: "Put the steps in order.",
      lines: [
        { id: "list", label: "Keep the allowed names in one list" },
        { id: "read", label: "Read a name from outside" },
        { id: "check", label: "Ask whether the list contains that name" },
        { id: "act", label: "Act only in the branch where it does" },
      ],
      answer: ["list", "read", "check", "act"],
      why: "The policy exists first. Then a name arrives. Then you test membership. The action sits in the true branch, not before the test.",
    },
  },
  {
    id: "result",
    chapter: "ch9",
    title: "Refuse the line and continue",
    minutes: 12,
    book: `${book}/ch09-02-recoverable-errors-with-result.html`,
    bookLabel: "The Book, chapter 9.2",
    example: `${rbe}/error/result.html`,
    exampleLabel: "Rust by Example: Result",
    summary: [
      "Result is Ok(value) or Err(reason). The sample tries to parse a line into a u8. The word nope is not a number, so the function returns Err. main matches and prints a refusal. The program does not panic.",
      "The ? operator is the short form inside a function that also returns Result. It returns the error early, or unwraps the Ok so you can keep going. expect is still the panic. Result is the version that stays alive.",
    ],
    samples: [{
      title: "src/main.rs",
      filename: "src/main.rs",
      body: `fn parse_count(line: &str) -> Result<u8, String> {
    line.trim()
        .parse::<u8>()
        .map_err(|_| "not a whole number".to_string())
}

fn main() {
    match parse_count("nope") {
        Ok(n) => println!("agent: count {n}"),
        Err(reason) => println!("agent: refused, {reason}"),
    }
}
`,
    }],
    security: "Untrusted input uses Result, not unwrap and not expect, once you know this chapter. A panic on a bad request takes down the process. A refusal answers that one line and waits for the next. Do not put the raw line into the error string if the line might be a secret.",
    exercises: [
      {
        id: "result-out",
        kind: "predict",
        prompt: "What does the sample print?",
        options: [
          { id: "refused", label: "agent: refused, not a whole number" },
          { id: "zero", label: "agent: count 0" },
          { id: "panic", label: "It panics on nope." },
        ],
        answer: "refused",
        why: "parse fails, map_err builds the message, and the Err arm prints agent: refused, not a whole number.",
      },
      {
        id: "result-q",
        kind: "choice",
        prompt: "What does ? do in a function that returns Result?",
        options: [
          { id: "early", label: "On Err, it returns that error from the function. On Ok, you get the value." },
          { id: "panic", label: "It always panics." },
          { id: "ignore", label: "It turns every error into Ok(0)." },
        ],
        answer: "early",
        why: "? is an early return for the error case. The happy path continues with the inner value. The function’s return type must be a Result compatible with that error.",
      },
    ],
    puzzle: {
      id: "result-habit",
      kind: "choice",
      title: "The line that must not crash you",
      prompt: "A request body fails to parse. Which call belongs on that path?",
      options: [
        { id: "match", label: "match, or ?, and answer with a refusal." },
        { id: "unwrap", label: "unwrap, so a bad body stops the process." },
        { id: "expect", label: "expect, for the same reason." },
      ],
      answer: "match",
      why: "unwrap and expect panic. A bad request is normal. Match on the Result, refuse that request, and keep the process up.",
    },
  },
  {
    id: "traits",
    chapter: "ch10",
    title: "One function, any tool that can label itself",
    minutes: 10,
    book: `${book}/ch10-02-traits.html`,
    bookLabel: "The Book, chapter 10.2",
    example: `${rbe}/trait.html`,
    exampleLabel: "Rust by Example: traits",
    summary: [
      "A trait is a set of methods a type promises to have. Report asks for a label. Status implements it. announce takes anything that implements Report, and it only borrows that value.",
      "The caller keeps ownership. The function sees the label, which is a borrowed str, not a cloned secret.",
    ],
    samples: [{
      title: "src/main.rs",
      filename: "src/main.rs",
      body: `trait Report {
    fn label(&self) -> &str;
}

struct Status;

impl Report for Status {
    fn label(&self) -> &str {
        "status"
    }
}

fn announce(tool: &impl Report) {
    println!("agent: {} ok", tool.label());
}

fn main() {
    announce(&Status);
}
`,
    }],
    security: "A trait method that returns &str should borrow data the type already owns, or return a literal. Do not add a method that returns a cloned secret just so a logger can store it. The trait is the public behavior. Keep the secret off that trait.",
    exercises: [
      {
        id: "trait-out",
        kind: "predict",
        prompt: "What does the sample print?",
        options: [
          { id: "ok", label: "agent: status ok" },
          { id: "impl", label: "agent: Report ok" },
          { id: "empty", label: "agent:  ok" },
        ],
        answer: "ok",
        why: "Status::label returns status. announce prints agent: status ok.",
      },
      {
        id: "trait-borrow",
        kind: "choice",
        prompt: "What does &impl Report mean for the caller’s value?",
        options: [
          { id: "keep", label: "announce borrows it. The caller still owns it." },
          { id: "move", label: "announce takes ownership." },
          { id: "copy", label: "announce clones every field." },
        ],
        answer: "keep",
        why: "The argument is a shared borrow. announce can call label. It does not take ownership and it does not clone the value.",
      },
    ],
    puzzle: {
      id: "trait-secret",
      kind: "choice",
      title: "What the trait should return",
      prompt: "A tool has a secret key and a public name. What should the trait method return?",
      options: [
        { id: "name", label: "The public name, as a borrow." },
        { id: "key", label: "The key, cloned, so callers can log it." },
        { id: "both", label: "Both, joined into one String." },
      ],
      answer: "name",
      why: "The trait is the behavior you are willing to share. The name is enough. The key stays a private field with one owner.",
    },
  },
  {
    id: "lifetimes",
    chapter: "ch10",
    title: "A borrow cannot outlive its owner",
    minutes: 10,
    book: `${book}/ch10-03-lifetime-syntax.html`,
    bookLabel: "The Book, chapter 10.3",
    example: `${rbe}/scope/lifetime.html`,
    exampleLabel: "Rust by Example: lifetimes",
    summary: [
      "A lifetime is the stretch of code where a borrow is valid. It cannot be longer than the owner of the data. Most of the time the compiler sees this and you write nothing. You name a lifetime when a function returns a reference and the compiler asks which input that reference comes from.",
      "Returning a reference to a local variable is always wrong. The local dies at the end of the function. The caller would be holding a borrow of nothing.",
    ],
    samples: [{
      title: "The shape that fails",
      filename: "src/main.rs (will not compile)",
      body: `fn secret_view<'a>() -> &'a String {
    let secret = String::from("sk-demo-only");
    &secret
}
`,
    }],
    security: "A dangling reference would let you read memory the owner already dropped. Safe Rust refuses to compile it. Do not “fix” that error by leaking the secret into a static, or by reaching for unsafe. Return an owned String if the caller must keep the data, or take the String from the caller and borrow that.",
    exercises: [
      {
        id: "life-why",
        kind: "choice",
        prompt: "Why does secret_view fail to compile?",
        options: [
          { id: "local", label: "It returns a borrow of a local that is about to be dropped." },
          { id: "pub", label: "The function is missing pub." },
          { id: "mut", label: "secret needs to be mut." },
        ],
        answer: "local",
        why: "secret is created inside the function and dropped when the function returns. Naming the lifetime 'a does not keep it alive. The compiler reports that you cannot return a reference to that local.",
      },
      {
        id: "life-fix",
        kind: "choice",
        prompt: "The caller needs to keep the text. Which fix stays in safe Rust?",
        options: [
          { id: "owned", label: "Return String, an owned value." },
          { id: "static", label: "Leak it into a static so the borrow never ends." },
          { id: "unsafe", label: "Mark the function unsafe and return the reference anyway." },
        ],
        answer: "owned",
        why: "An owned String moves to the caller, who becomes the new owner. A static leak and an unsafe cast both keep a value alive for the wrong reason.",
      },
    ],
    puzzle: {
      id: "life-name",
      kind: "choice",
      title: "When you write a lifetime",
      prompt: "When do you add a lifetime parameter such as 'a?",
      options: [
        { id: "ask", label: "When a function returns a reference and the compiler asks which input it borrows." },
        { id: "always", label: "On every function, or the program is unsafe." },
        { id: "never", label: "Never. Lifetimes are only in the Nomicon." },
      ],
      answer: "ask",
      why: "Elision covers the common cases. You write 'a when two references are tied together and the compiler cannot pick which input the output borrows.",
    },
  },
  {
    id: "tests",
    chapter: "ch11",
    title: "A test that the bad line is rejected",
    minutes: 8,
    book: `${book}/ch11-01-writing-tests.html`,
    bookLabel: "The Book, chapter 11.1",
    example: `${rbe}/testing.html`,
    exampleLabel: "Rust by Example: testing",
    practice: "Rustlings folder: tests",
    summary: [
      "#[test] marks a function that cargo test will run. assert! fails the test when its condition is false. The sample’s parser accepts only a u8. The test feeds it the word nope and asserts that the parse fails.",
      "A test is how the allowlist stays true after you edit the function. Run cargo test before you trust a change.",
    ],
    samples: [{
      title: "src/main.rs",
      filename: "src/main.rs",
      body: `fn accepts_count(line: &str) -> bool {
    line.trim().parse::<u8>().is_ok()
}

fn main() {
    println!("agent: {}", accepts_count("4"));
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn rejects_a_word() {
        assert!(!accepts_count("nope"));
    }
}
`,
    }],
    security: "Test the refusal, not only the happy path. A parser that accepts \"nope\", an empty string, or a number that does not fit is a broken gate. One test named for the refusal is worth more than a test that only checks \"4\".",
    exercises: [
      {
        id: "test-out",
        kind: "predict",
        prompt: "What does cargo run print? It runs main, not the test.",
        options: [
          { id: "true", label: "agent: true" },
          { id: "false", label: "agent: false" },
          { id: "nope", label: "agent: nope" },
        ],
        answer: "true",
        why: "main calls accepts_count(\"4\"). 4 fits in a u8, so is_ok is true and the program prints agent: true.",
      },
      {
        id: "test-cmd",
        kind: "fill",
        prompt: "Type the Cargo command that runs rejects_a_word.",
        placeholder: "command",
        answer: ["cargo test"],
        why: "cargo test compiles the #[test] functions and runs them. cargo run only runs main.",
      },
    ],
    puzzle: {
      id: "test-assert",
      kind: "choice",
      title: "The assertion",
      prompt: "rejects_a_word should fail the build if nope suddenly parses. Which assertion is that?",
      options: [
        { id: "not", label: "assert!(!accepts_count(\"nope\"))" },
        { id: "ok", label: "assert!(accepts_count(\"nope\"))" },
        { id: "print", label: "println!(\"{}\", accepts_count(\"nope\"))" },
      ],
      answer: "not",
      why: "The test wants the parse to fail. assert! of the negated call fails the test if nope is ever accepted. A print does not fail the test.",
    },
  },
  {
    id: "iterators",
    chapter: "ch13",
    title: "Keep the names, drop the rest",
    minutes: 8,
    book: `${book}/ch13-02-iterators.html`,
    bookLabel: "The Book, chapter 13.2",
    summary: [
      "An iterator walks a collection one item at a time. filter keeps the items where the closure returns true. The sample drops the name drop and joins what remains.",
      "Nothing is executed. The names are data. filter is the allowlist written as a pass over a list.",
    ],
    samples: [{
      title: "src/main.rs",
      filename: "src/main.rs",
      body: `fn main() {
    let tools = ["status", "drop", "stop"];
    let kept: Vec<&str> = tools.into_iter().filter(|name| *name != "drop").collect();
    println!("agent: {}", kept.join(" "));
}
`,
    }],
    security: "Filtering a list of names does not make those names safe to pass to a shell. It only means you dropped the ones you already know you do not want. The names you keep still need to be in the allowlist before you act on them. drop in this sample is a word, not the Drop trait and not a command.",
    exercises: [
      {
        id: "iter-out",
        kind: "predict",
        prompt: "What does the sample print?",
        options: [
          { id: "both", label: "agent: status stop" },
          { id: "all", label: "agent: status drop stop" },
          { id: "drop", label: "agent: drop" },
        ],
        answer: "both",
        why: "filter removes drop. status and stop remain, joined by a space: agent: status stop.",
      },
      {
        id: "iter-closure",
        kind: "choice",
        prompt: "In filter(|name| *name != \"drop\"), when does an item stay?",
        options: [
          { id: "true", label: "When the closure returns true." },
          { id: "false", label: "When the closure returns false." },
          { id: "drop", label: "Only when the item is the word drop." },
        ],
        answer: "true",
        why: "filter keeps items for which the closure returns true. *name != \"drop\" is true for status and stop.",
      },
    ],
    puzzle: {
      id: "iter-order",
      kind: "reorder",
      title: "The pass over the list",
      prompt: "Put the iterator steps in order.",
      lines: [
        { id: "src", label: "Start from the list of names" },
        { id: "filter", label: "Filter with a closure" },
        { id: "collect", label: "Collect the ones that stayed" },
        { id: "print", label: "Print the kept names" },
      ],
      answer: ["src", "filter", "collect", "print"],
      why: "The source, then filter, then collect into a Vec, then the print. The closure decides. It does not run the names as commands.",
    },
  },
  {
    id: "dependencies",
    chapter: "ch14",
    title: "Read the crate name before you add it",
    minutes: 10,
    book: `${book}/ch14-02-publishing-to-crates-io.html`,
    bookLabel: "The Book, chapter 14, and the Cargo book",
    also: [{ href: "https://doc.rust-lang.org/cargo/reference/specifying-dependencies.html", label: "The Cargo book: specifying dependencies" }],
    summary: [
      "A dependency is someone else’s crate, fetched by the name in Cargo.toml. cargo add writes that name and a version. One wrong letter is a different crate. Read the name on crates.io, then look at the repository it points to.",
      "An application should commit Cargo.lock. The lockfile is the exact set of versions you built and tested. The next build on this machine, and in CI, uses that set until you choose to update.",
    ],
    samples: [{
      title: "Cargo.toml",
      filename: "Cargo.toml",
      body: `[package]
name = "agent-desk"
version = "0.1.0"
edition = "2024"

[dependencies]
`,
    }],
    security: "Typosquatting is a real crate that differs by a character and runs as part of your build. Build scripts and procedural macros execute on your machine when you compile. Add a dependency when you can say what it does. Commit Cargo.lock for this app. Update on purpose, then look at RustSec.",
    exercises: [
      {
        id: "dep-lock",
        kind: "choice",
        prompt: "This desk is an application. What do you do with Cargo.lock?",
        options: [
          { id: "commit", label: "Commit it, so builds keep the versions you tested." },
          { id: "delete", label: "Delete it on every build so you always get the newest crates." },
          { id: "secret", label: "Put API keys in it." },
        ],
        answer: "commit",
        why: "For an application, Cargo.lock pins the dependency graph. Deleting it on purpose is how you drift. Secrets do not belong in the lockfile or in Cargo.toml.",
      },
      {
        id: "dep-name",
        kind: "choice",
        prompt: "You meant the crate serde and the search shows serdee. What do you add?",
        options: [
          { id: "stop", label: "Neither, until you have checked the name and the repository." },
          { id: "close", label: "serdee, because it appeared first." },
          { id: "both", label: "Both, in case one fails to compile." },
        ],
        answer: "stop",
        why: "A near name is a different package. Confirm the spelling and the source repository before cargo add. The first search hit is not a review.",
      },
    ],
    puzzle: {
      id: "dep-order",
      kind: "reorder",
      title: "Add a crate on purpose",
      prompt: "Put the steps in order.",
      lines: [
        { id: "need", label: "Name the job the crate must do" },
        { id: "read", label: "Read the exact crate name and its repository" },
        { id: "add", label: "Add it and commit Cargo.lock" },
        { id: "audit", label: "Glance at advisories when you update" },
      ],
      answer: ["need", "read", "add", "audit"],
      why: "Need, then the real name, then the lockfile, then the advisory habit when versions move. cargo add is the third step, not the first.",
    },
  },
  {
    id: "box-owner",
    chapter: "ch15",
    title: "Box is still one owner",
    minutes: 8,
    book: `${book}/ch15-01-box.html`,
    bookLabel: "The Book, chapter 15.1",
    example: `${rbe}/std/box.html`,
    exampleLabel: "Rust by Example: Box",
    summary: [
      "Box<T> owns a T on the heap. There is still one owner. When the Box is dropped, the T is dropped. The sample boxes a String and prints its length. Deref lets you call len without taking the String out.",
      "Rc and Arc are the types that add owners on purpose. Each clone of an Rc is another handle to the same value. That is useful for a shared graph. It is a poor place to keep a secret.",
    ],
    samples: [{
      title: "src/main.rs",
      filename: "src/main.rs",
      body: `fn main() {
    let note = Box::new(String::from("status"));
    println!("agent: {} chars", note.len());
}
`,
    }],
    security: "One Box, one owner, same rule as a local String. Rc::clone does not copy the characters. It copies a pointer and increases a count, so every clone can reach the same secret. Prefer a single owner unless you have a reason to share, and do not log through every clone.",
    exercises: [
      {
        id: "box-out",
        kind: "predict",
        prompt: "What does the sample print?",
        options: [
          { id: "six", label: "agent: 6 chars" },
          { id: "box", label: "agent: Box chars" },
          { id: "status", label: "agent: status" },
        ],
        answer: "six",
        why: "The String is status, six characters. len goes through the Box to the String. The program prints agent: 6 chars.",
      },
      {
        id: "box-drop",
        kind: "choice",
        prompt: "note goes out of scope. What happens to the String inside the Box?",
        options: [
          { id: "drop", label: "It is dropped. One owner, then no owner." },
          { id: "leak", label: "It stays on the heap until you call free." },
          { id: "share", label: "Every earlier borrow becomes a new owner." },
        ],
        answer: "drop",
        why: "Dropping the Box drops the String and frees the heap buffer. You do not call free. Sharing would have required Rc or Arc, which this sample does not use.",
      },
    ],
    puzzle: {
      id: "box-rc",
      kind: "choice",
      title: "How many owners",
      prompt: "You want a secret to have one owner. Which type do you reach for first?",
      options: [
        { id: "string", label: "String, or Box<String> if you need the heap." },
        { id: "rc", label: "Rc<String>, so every log line can clone a handle." },
        { id: "static", label: "A public static, so the whole program can read it." },
      ],
      answer: "string",
      why: "String and Box keep a single owner. Rc and a public static both widen who can reach the value. Start with one owner.",
    },
  },
  {
    id: "threads",
    chapter: "ch16",
    title: "The worker gets what you move",
    minutes: 10,
    book: `${book}/ch16-01-threads.html`,
    bookLabel: "The Book, chapter 16.1",
    example: `${rbe}/std/thread.html`,
    exampleLabel: "Rust by Example: threads",
    summary: [
      "thread::spawn starts work on another thread. The closure owns what it captures. The sample captures nothing and prints from the worker. join waits until that thread finishes. expect here is on a worker that panicked, not on user input.",
      "A String moved into the closure is gone from the outside. The worker is the new owner. That is the same move as calling a function, across a thread boundary.",
    ],
    samples: [{
      title: "src/main.rs",
      filename: "src/main.rs",
      body: `use std::thread;

fn main() {
    let handle = thread::spawn(|| {
        println!("agent: worker ready");
    });
    handle.join().expect("worker stopped");
}
`,
    }],
    security: "Do not wrap a secret in Arc so every thread can read it, unless each of those threads truly needs it. Moving the secret into one worker keeps a single owner. A channel sends a value. It does not clone a key into five logs. join tells you the worker finished. It does not make a data race safe. The type system already refused the race.",
    exercises: [
      {
        id: "thread-out",
        kind: "predict",
        prompt: "What does the sample print?",
        options: [
          { id: "ready", label: "agent: worker ready" },
          { id: "join", label: "worker stopped" },
          { id: "nothing", label: "Nothing. spawn never runs the closure." },
        ],
        answer: "ready",
        why: "The worker prints agent: worker ready. join waits for that to finish. expect runs only if the worker panicked.",
      },
      {
        id: "thread-move",
        kind: "choice",
        prompt: "You move a String secret into the spawn closure. Who owns it afterward?",
        options: [
          { id: "worker", label: "The worker. main cannot use the name." },
          { id: "both", label: "Both threads, automatically." },
          { id: "main", label: "main. The worker only borrowed it, with no annotation." },
        ],
        answer: "worker",
        why: "The closure takes ownership of captured values it needs to keep. After the move, main’s name is gone, the same as passing the String to a function.",
      },
    ],
    puzzle: {
      id: "thread-arc",
      kind: "choice",
      title: "Sharing a secret on purpose",
      prompt: "Five threads want to print a key. What does this desk do?",
      options: [
        { id: "one", label: "Keep one owner. Pass a decision, not the key." },
        { id: "arc", label: "Arc the key and print it from each thread." },
        { id: "static", label: "Make it a static str in the binary." },
      ],
      answer: "one",
      why: "Printing a key from five threads makes five copies in the logs. Send the worker a decision it can print. The key stays with one owner.",
    },
  },
  {
    id: "unsafe-door",
    chapter: "ch19",
    title: "Unsafe is a reviewed exception",
    minutes: 8,
    book: `${book}/ch19-01-unsafe-rust.html`,
    bookLabel: "The Book, chapter 19.1",
    example: `${rbe}/unsafe.html`,
    exampleLabel: "Rust by Example: unsafe",
    summary: [
      "Safe Rust refuses programs that break the language’s rules. An unsafe block is you telling the compiler you will uphold those rules yourself for a few lines. The rest of the program stays checked.",
      "The usual reasons are a narrow FFI call into C you have audited, or a type whose invariant the compiler cannot see. Skipping a borrow-checker error is not one of the reasons. The Rustonomicon, in Master, is the long version. This lesson is the rule for whether you open the door.",
    ],
    samples: [{
      title: "src/main.rs",
      filename: "src/main.rs",
      body: `fn main() {
    let n = 1;
    println!("agent: {n}");
}
`,
    }],
    security: "If the compiler rejects a program, change the design until safe Rust accepts it. Do not wrap the error in unsafe to make it build. Unsafe code can break memory safety for the whole process, including code that looks safe. Review it as a boundary, keep it small, and do not hide a secret’s address behind a raw pointer so you can ignore ownership.",
    exercises: [
      {
        id: "unsafe-why",
        kind: "choice",
        prompt: "Which task belongs in an unsafe block?",
        options: [
          { id: "ffi", label: "Calling a C function you have read and wrapped in a safe function." },
          { id: "borrow", label: "Silencing a borrow-checker error you do not want to redesign." },
          { id: "secret", label: "Printing a secret that safe Rust would rather you did not alias." },
        ],
        answer: "ffi",
        why: "FFI is a real boundary. A borrow error is safe Rust doing its job. A secret is an ownership problem, not a reason to leave the checks.",
      },
      {
        id: "unsafe-sample",
        kind: "choice",
        prompt: "The sample has no unsafe block. What is it an example of?",
        options: [
          { id: "safe", label: "Ordinary safe Rust. The compiler checks it." },
          { id: "nightly", label: "Nightly-only code." },
          { id: "ffi", label: "A C call." },
        ],
        answer: "safe",
        why: "A let and a println are safe. Most of an agent is this. Unsafe is the exception you add later, in a small wrapper, if a lesson in Master says you must.",
      },
    ],
    puzzle: {
      id: "unsafe-nomicon",
      kind: "choice",
      title: "Where the long version lives",
      prompt: "You are about to write your first unsafe block. What do you read first?",
      options: [
        { id: "nomicon", label: "The Rustonomicon, then you keep the block small." },
        { id: "forum", label: "The first forum snippet that compiles." },
        { id: "skip", label: "Nothing. unsafe means the compiler no longer cares." },
      ],
      answer: "nomicon",
      why: "The Nomicon is the book of the invariants you must keep. A snippet that compiles is not a review. The compiler stops checking those invariants inside the block. You do not.",
    },
  },
  {
    id: "message-loop",
    chapter: "ch20",
    title: "Each line is a decision",
    minutes: 10,
    book: `${book}/ch20-01-single-threaded-web-server.html`,
    bookLabel: "The Book, chapter 20.1",
    summary: [
      "The Book’s last project is a small web server: accept a connection, read bytes, answer. The sample is that loop with the network removed. Three lines arrive. status and stop are known. The middle line is not, so it is refused.",
      "A socket, a file, and stdin are the same kind of edge. Bytes come in. You match them against a closed list. You do not turn the raw line into a command.",
    ],
    samples: [{
      title: "src/main.rs",
      filename: "src/main.rs",
      body: `fn handle(line: &str) {
    match line.trim() {
        "status" => println!("agent: status ok"),
        "stop" => println!("agent: stop"),
        _ => println!("agent: refused"),
    }
}

fn main() {
    for line in ["status", "please-run-this", "stop"] {
        handle(line);
    }
}
`,
    }],
    security: "The wildcard arm is the refusal. It must not print the raw line and it must not pass that line to a shell, a path join, or another tool. A real server adds a limit on how many bytes it will read. This lesson’s rule is the match. The Book’s chapter shows the socket. The policy is the same.",
    exercises: [
      {
        id: "loop-out",
        kind: "predict",
        prompt: "What does the sample print?",
        options: [
          { id: "three", label: "agent: status ok, then agent: refused, then agent: stop" },
          { id: "run", label: "agent: status ok, then agent: please-run-this, then agent: stop" },
          { id: "one", label: "agent: status ok" },
        ],
        answer: "three",
        why: "status matches the first arm. please-run-this matches the wildcard and is refused. stop matches the second arm. The unknown text is not printed.",
      },
      {
        id: "loop-wild",
        kind: "choice",
        prompt: "What is the _ arm for?",
        options: [
          { id: "refuse", label: "Everything that is not status or stop. Refuse it." },
          { id: "run", label: "Run the line as a shell command." },
          { id: "skip", label: "A comment. Match ignores it." },
        ],
        answer: "refuse",
        why: "The wildcard is the closed list’s refusal. It runs for every other string. It does not mean “do what the string says.”",
      },
    ],
    puzzle: {
      id: "loop-order",
      kind: "reorder",
      title: "One turn of a server",
      prompt: "Put one turn in order.",
      lines: [
        { id: "read", label: "Read a bounded line from the outside" },
        { id: "trim", label: "Trim it and match it against the closed list" },
        { id: "ok", label: "Answer ok for a known name" },
        { id: "no", label: "Answer refused for everything else" },
      ],
      answer: ["read", "trim", "ok", "no"],
      why: "Read, then match, then the known arms, then the refusal. The refusal is part of the turn, not an error in the program.",
    },
  },
  {
    id: "std-docs",
    chapter: "grow",
    title: "Read a standard library page",
    minutes: 8,
    book: "https://doc.rust-lang.org/std/",
    bookLabel: "The standard library",
    summary: [
      "The standard library docs are the pages for the types you already use: String, Vec, Result, Option. A page lists the type, the methods, and a short example. When you forget whether trim borrows or consumes, you open that page instead of guessing.",
      "rustup doc opens the same book offline. The desk links the web version. The habit is the same: look up the method you are about to call.",
    ],
    samples: [{
      title: "Where to look",
      filename: "terminal",
      body: "rustup doc --std\n",
    }],
    security: "The docs tell you whether a method panics. unwrap on Result is documented to panic. checked_add is documented to return None. Read that line before you use a method on a length, a count, or a parse of outside data.",
    exercises: [
      {
        id: "std-where",
        kind: "choice",
        prompt: "You forget what String::trim returns. Where do you look first?",
        options: [
          { id: "std", label: "The standard library page for String." },
          { id: "forum", label: "A forum thread from 2016." },
          { id: "nomicon", label: "The Rustonomicon." },
        ],
        answer: "std",
        why: "trim is a normal library method. Its page is in std. The Nomicon is for unsafe. A forum thread can be wrong or out of date.",
      },
      {
        id: "std-cmd",
        kind: "fill",
        prompt: "Type the command that opens the offline standard library docs.",
        placeholder: "command",
        answer: ["rustup doc --std", "rustup doc"],
        why: "rustup doc --std opens the standard library. rustup doc opens the full local documentation set, which includes it.",
      },
    ],
    puzzle: {
      id: "std-panic",
      kind: "choice",
      title: "The line on the docs page",
      prompt: "A method’s docs say it panics if the input is empty. The input is a request. What do you do?",
      options: [
        { id: "check", label: "Check for empty first, or use a method that returns Result or Option." },
        { id: "call", label: "Call it anyway. Panics only happen in examples." },
        { id: "unsafe", label: "Call it inside unsafe so it cannot panic." },
      ],
      answer: "check",
      why: "A documented panic still panics. unsafe does not catch it. Branch on the empty input, or pick the method that returns a Result.",
    },
  },
  {
    id: "error-index",
    chapter: "grow",
    title: "The compiler’s longer explanation",
    minutes: 7,
    book: "https://doc.rust-lang.org/error-index.html",
    bookLabel: "The compiler error index",
    also: [{ href: "https://doc.rust-lang.org/error-index.html#E0382", label: "E0382, use of a moved value" }],
    summary: [
      "When rustc prints an error code such as E0382, that code has a page. The page restates the rule and shows a small before-and-after. E0382 is the move you already met: the name was used after its value moved.",
      "rustc --explain E0382 prints the same note in the terminal. The index is how you learn the compiler’s vocabulary without guessing.",
    ],
    samples: [{
      title: "terminal",
      filename: "terminal",
      body: "rustc --explain E0382\n",
    }],
    security: "Read the error. Do not silence it with a clone of a secret or with unsafe. E0382 on a secret means the owner changed. Decide who should own it, or borrow it. The index tells you the rule. It does not tell you to copy the value into a log.",
    exercises: [
      {
        id: "err-code",
        kind: "choice",
        prompt: "What is E0382 about?",
        options: [
          { id: "move", label: "Using a value after it was moved." },
          { id: "overflow", label: "An integer overflow in release mode." },
          { id: "nightly", label: "A nightly feature that is missing." },
        ],
        answer: "move",
        why: "E0382 is “borrow of moved value” or use after move. Overflow and nightly features have different notes.",
      },
      {
        id: "err-cmd",
        kind: "fill",
        prompt: "Type the command that explains E0382 in the terminal.",
        placeholder: "command",
        answer: ["rustc --explain E0382"],
        why: "rustc --explain plus the code prints the long note. The same text is on the error index site.",
      },
    ],
    puzzle: {
      id: "err-fix",
      kind: "choice",
      title: "After you read the page",
      prompt: "E0382 fires on a String named secret. Which fix fits the desk?",
      options: [
        { id: "borrow", label: "Borrow it, or decide the new owner on purpose." },
        { id: "clone", label: "secret.clone() so both sides can print the characters." },
        { id: "allow", label: "#[allow(dead_code)] and ignore the error." },
      ],
      answer: "borrow",
      why: "The error is about ownership. A borrow keeps one owner. A clone makes a second copy of the secret. allow does not apply to this error and would not fix the move.",
    },
  },
  {
    id: "cargo-docs",
    chapter: "grow",
    title: "Cargo, rustdoc, and what you publish",
    minutes: 8,
    book: "https://doc.rust-lang.org/cargo/",
    bookLabel: "The Cargo book",
    also: [{ href: "https://doc.rust-lang.org/rustdoc/", label: "The rustdoc book" }],
    summary: [
      "The Cargo book is the long version of the tool you already use: manifests, lockfiles, features, workspaces. rustdoc turns /// comments on public items into HTML. cargo doc --open builds that HTML on your machine.",
      "Docs are part of the public surface, same as pub. Anything you write in a doc comment can end up on the web if you publish the crate.",
    ],
    samples: [{
      title: "src/lib.rs",
      filename: "src/lib.rs",
      body: `/// Report that the status tool is allowed.
pub fn status_ok() -> &'static str {
    "agent: status ok"
}
`,
    }],
    security: "Do not put a key, a token, or a customer value in a doc comment, a Cargo.toml description, or an example that you publish. Examples in the docs are code people will copy. Keep them on fake data such as sk-demo-only, or on no secret at all.",
    exercises: [
      {
        id: "doc-cmd",
        kind: "fill",
        prompt: "Type the Cargo command that builds the docs and opens them.",
        placeholder: "command",
        answer: ["cargo doc --open"],
        why: "cargo doc builds the HTML. --open launches a browser on it. The rustdoc book explains the comment syntax.",
      },
      {
        id: "doc-secret",
        kind: "choice",
        prompt: "Where is a bad place to paste a real API key?",
        options: [
          { id: "docs", label: "In a /// example or a README in the repo." },
          { id: "env", label: "In an environment variable that is not committed." },
          { id: "cf", label: "In a Cloudflare secret for this desk’s chat." },
        ],
        answer: "docs",
        why: "Docs, READMEs, and git history are copies. An environment variable or a host secret stays out of the repo. This desk’s chat key belongs in Cloudflare, not in a source file.",
      },
    ],
    puzzle: {
      id: "doc-comment",
      kind: "choice",
      title: "What the comment is for",
      prompt: "What belongs in the /// comment on status_ok?",
      options: [
        { id: "behavior", label: "What the function returns, in words a caller can trust." },
        { id: "key", label: "The production key, so you do not forget it." },
        { id: "user", label: "A real user’s message, as a worked example." },
      ],
      answer: "behavior",
      why: "The comment documents behavior. Keys and real user data are not examples. A fake word such as status is enough.",
    },
  },
  {
    id: "editions",
    chapter: "grow",
    title: "Stable, editions, and the compiler book",
    minutes: 7,
    book: "https://doc.rust-lang.org/edition-guide/",
    bookLabel: "The edition guide",
    also: [{ href: "https://doc.rust-lang.org/rustc/", label: "The rustc book" }],
    summary: [
      "An edition is a set of defaults, chosen in Cargo.toml. The edition guide lists what changed in 2015, 2018, 2021, and 2024. You keep the edition cargo new wrote, unless you are maintaining an older crate on purpose.",
      "The rustc book is the compiler’s own manual: flags, targets, and explains. This desk stays on stable. Nightly is how you opt into unfinished features. That opt-in is the Master stage, not the daily toolchain.",
    ],
    samples: [{
      title: "terminal",
      filename: "terminal",
      body: "rustup show\nrustc --version\n",
    }],
    security: "A study machine on stable receives fixes through rustup update. A machine pinned to an old nightly does not, and it can compile code that stable will reject. Do not copy a #![feature] line into this project to make a snippet build.",
    exercises: [
      {
        id: "ed-show",
        kind: "fill",
        prompt: "Type the command that shows the active toolchain.",
        placeholder: "command",
        answer: ["rustup show"],
        why: "rustup show prints the active toolchain and the targets you have installed. rustc --version prints only the compiler.",
      },
      {
        id: "ed-stable",
        kind: "choice",
        prompt: "A snippet needs #![feature(...)]. What does this desk do?",
        options: [
          { id: "skip", label: "Leave it. The study toolchain stays stable." },
          { id: "nightly", label: "Switch the whole machine to nightly so the snippet builds." },
          { id: "force", label: "Put the feature flag in Cargo.toml on stable. Cargo will allow it." },
        ],
        answer: "skip",
        why: "Feature flags are nightly. Stable rejects them. Switching the whole study machine to nightly is how you leave the toolchain this path is written for.",
      },
    ],
    puzzle: {
      id: "ed-year",
      kind: "choice",
      title: "The year in Cargo.toml",
      prompt: "cargo new wrote edition = \"2024\". A blog says to set 2018. What do you keep?",
      options: [
        { id: "file", label: "2024, the year cargo wrote, unless you are porting an old crate." },
        { id: "blog", label: "2018, so the blog’s snippets match." },
        { id: "blank", label: "Delete the key. Cargo guesses." },
      ],
      answer: "file",
      why: "The edition in a new project matches the toolchain. The edition guide explains older editions when you must work in one. Guessing is not a setting Cargo has.",
    },
  },
  {
    id: "cli-args",
    chapter: "grow",
    title: "Arguments are untrusted too",
    minutes: 8,
    book: "https://rust-cli.github.io/book/",
    bookLabel: "The Command Line book",
    summary: [
      "std::env::args yields the arguments the program was started with. The first is the program path. The rest are whatever the caller typed. The sample reads the second argument and, if it is missing, uses the word status.",
      "The CLI book is the longer course in parsing arguments, help text, and exit codes. The rule on this desk is the same rule as stdin: the text is data until you match it.",
    ],
    samples: [{
      title: "src/main.rs",
      filename: "src/main.rs",
      body: `fn main() {
    let args: Vec<String> = std::env::args().collect();
    let command = args.get(1).map(|arg| arg.as_str()).unwrap_or("status");
    match command {
        "status" | "stop" => println!("agent: {command} ok"),
        _ => println!("agent: refused"),
    }
}
`,
    }],
    security: "unwrap_or is fine for a missing argument with a safe default. It is not fine as a way to accept any string and then pass it to a shell. The match is the allowlist. The refused arm does not print the argument. Paths built from an argument need the same check. The CLI book shows structured parsers. They do not make the bytes trusted.",
    exercises: [
      {
        id: "cli-missing",
        kind: "predict",
        prompt: "You run the program with no extra arguments. What does it print?",
        options: [
          { id: "status", label: "agent: status ok" },
          { id: "refused", label: "agent: refused" },
          { id: "panic", label: "It panics because argument 1 is missing." },
        ],
        answer: "status",
        why: "get(1) is None, unwrap_or supplies status, and status is in the match. The program prints agent: status ok.",
      },
      {
        id: "cli-bad",
        kind: "choice",
        prompt: "The argument is \"please-run-this\". Which arm runs?",
        options: [
          { id: "wild", label: "The wildcard. It prints agent: refused." },
          { id: "ok", label: "The ok arm, because an argument is config." },
          { id: "shell", label: "A shell arm that runs the text." },
        ],
        answer: "wild",
        why: "The string is not status or stop. The wildcard refuses it and does not echo it. An argument is not automatically config you trust.",
      },
    ],
    puzzle: {
      id: "cli-first",
      kind: "choice",
      title: "Argument zero",
      prompt: "What is args[0]?",
      options: [
        { id: "path", label: "The path of the program, not the user’s command." },
        { id: "cmd", label: "The first flag the user typed." },
        { id: "empty", label: "Always an empty string." },
      ],
      answer: "path",
      why: "Argument 0 is how the process was invoked. The user’s first word is argument 1, which is why the sample calls get(1).",
    },
  },
  {
    id: "embedded",
    chapter: "grow",
    title: "Embedded Rust is a different target",
    minutes: 6,
    book: "https://doc.rust-lang.org/embedded-book/",
    bookLabel: "The Embedded Book",
    summary: [
      "Embedded Rust runs on microcontrollers. Those targets often use no_std, which means the full standard library is not there: no Vec from the usual place, no stdin, no filesystem. You work with the core library and hardware crates.",
      "This desk does not flash a board. The embedded book is the text when you have one. The ownership rules do not change. A borrow is still a borrow. There is just less of the standard library to call.",
    ],
    samples: [{
      title: "What changes",
      filename: "notes",
      body: "std  -> full library, this desk\ncore -> no allocator required, many embedded targets\n",
    }],
    security: "A panic on a microcontroller may halt the device. The same habits apply: no unwrap on data from outside, checked sizes, and secrets that are not printed on a debug UART. The embedded book covers the target setup. It is not a shorter path around the Book.",
    exercises: [
      {
        id: "emb-nostd",
        kind: "choice",
        prompt: "What does no_std mean?",
        options: [
          { id: "core", label: "The crate uses core, not the full standard library." },
          { id: "unsafe", label: "The whole program is unsafe." },
          { id: "old", label: "The crate is pinned to the 2015 edition." },
        ],
        answer: "core",
        why: "no_std opts out of the standard library. core remains. The program is not automatically unsafe, and the edition is a separate choice.",
      },
      {
        id: "emb-desk",
        kind: "choice",
        prompt: "When do you follow the embedded book on this desk?",
        options: [
          { id: "board", label: "When you have a board and you already read the safe-language chapters." },
          { id: "first", label: "Before chapter 1, because embedded is smaller." },
          { id: "never", label: "Never. Embedded Rust uses a different language." },
        ],
        answer: "board",
        why: "It is the same language with a thinner library and a different target. Read it when the hardware is in front of you, after the Book’s opening path.",
      },
    ],
    puzzle: {
      id: "emb-panic",
      kind: "choice",
      title: "A panic on a device",
      prompt: "Why is unwrap on a sensor reading a poor fit for a board?",
      options: [
        { id: "halt", label: "A panic can halt the device instead of handling a bad reading." },
        { id: "speed", label: "unwrap is slower than a match." },
        { id: "std", label: "unwrap exists only in std, so the code will not parse." },
      ],
      answer: "halt",
      why: "unwrap panics when the Result is Err. On a board, that panic may stop the firmware. Match and handle the bad reading. unwrap is also in core. The issue is the panic, not the module path.",
    },
  },
  {
    id: "anssi",
    chapter: "grow",
    title: "The secure-guidelines checklist",
    minutes: 8,
    book: "https://anssi-fr.github.io/rust-guide/",
    bookLabel: "Secure Rust Guidelines (ANSSI)",
    summary: [
      "The French cybersecurity agency’s Rust guide is a checklist for programs with a real security requirement. Their own introduction says it is not a course. You can read it now because the Book’s rules are on this desk.",
      "The overlap with the lessons you have is deliberate: no unwrap on outside data, checked arithmetic, dependencies you can name, unsafe kept small, and secrets that are not copied into logs.",
    ],
    samples: [{
      title: "Rules this desk already uses",
      filename: "notes",
      body: "parse outside data into Result or a closed enum\nchecked_add on a size\nCargo.lock committed, names read before add\nunsafe only at a reviewed boundary\none owner for a secret\n",
    }],
    security: "The guide is the place you go when a program must hold that bar, not when you want a new syntax trick. If a recommendation surprises you, the Book chapter it rests on is the thing to reread. Do not treat the guide as permission to write attack tools. It is a list of ways to stay in the safe subset.",
    exercises: [
      {
        id: "anssi-role",
        kind: "choice",
        prompt: "What is the ANSSI guide for?",
        options: [
          { id: "check", label: "A checklist on top of Rust you already read." },
          { id: "start", label: "The first tutorial, before the Book." },
          { id: "exploit", label: "A catalog of attacks written in Rust." },
        ],
        answer: "check",
        why: "The guide says it is not a course. It collects recommendations so a security-minded program does not give the compiler’s guarantees away. It is not an attack manual.",
      },
      {
        id: "anssi-unwrap",
        kind: "choice",
        prompt: "Which line would the checklist push back on, for a value that came from a request?",
        options: [
          { id: "unwrap", label: "value.unwrap()" },
          { id: "match", label: "match value { Ok(n) => ..., Err(_) => refuse }" },
          { id: "checked", label: "len.checked_add(1)" },
        ],
        answer: "unwrap",
        why: "unwrap panics on Err. The match refuses and continues. checked_add is the overflow habit from the early lessons. The checklist and this desk agree.",
      },
    ],
    puzzle: {
      id: "anssi-order",
      kind: "reorder",
      title: "When you open the guide",
      prompt: "Put the reading order in place.",
      lines: [
        { id: "book", label: "Finish the safe-language lessons on this desk" },
        { id: "guide", label: "Read the ANSSI guide as a checklist" },
        { id: "code", label: "Compare a real crate against that list" },
        { id: "unsafe", label: "Open the Nomicon only if that crate must use unsafe" },
      ],
      answer: ["book", "guide", "code", "unsafe"],
      why: "The language, then the checklist, then a real crate, then unsafe only if the crate actually needs it. The Nomicon is not step two.",
    },
  },
  {
    id: "rustsec",
    chapter: "grow",
    title: "An advisory means a crate version",
    minutes: 7,
    book: "https://rustsec.org",
    bookLabel: "RustSec",
    summary: [
      "RustSec is a database of advisories against crate versions. An advisory is a reported problem in a published crate, with the versions it affects and usually a fixed version. It is not a statement that the Rust language is unsafe.",
      "cargo audit, from the rustsec tools, checks Cargo.lock against that database. The stay-current card on this desk is the small version of the same habit: update the toolchain, and look at the advisories.",
    ],
    samples: [{
      title: "When you have dependencies",
      filename: "terminal",
      body: "cargo install cargo-audit\ncargo audit\n",
    }],
    security: "An advisory tells you to upgrade or remove a dependency. It does not tell you how to use the bug. Read the fixed version, change Cargo.toml or run cargo update within the range you intend, and commit the new Cargo.lock. If there is no fix, remove the crate or stop shipping that binary.",
    exercises: [
      {
        id: "sec-mean",
        kind: "choice",
        prompt: "RustSec lists an advisory against one version of a crate you depend on. What is that?",
        options: [
          { id: "crate", label: "A reported problem in that crate version. You update or remove it." },
          { id: "lang", label: "Proof that safe Rust does not hold." },
          { id: "ignore", label: "A notice you can ignore if the program still compiles." },
        ],
        answer: "crate",
        why: "Advisories are about crate versions in the ecosystem. The language rules did not change. Compiling does not mean the dependency is still a version you want to ship.",
      },
      {
        id: "sec-cmd",
        kind: "fill",
        prompt: "After cargo-audit is installed, type the command that checks the lockfile.",
        placeholder: "command",
        answer: ["cargo audit"],
        why: "cargo audit reads Cargo.lock and compares it to the advisory database. cargo install cargo-audit is how you get the tool, once.",
      },
    ],
    puzzle: {
      id: "sec-fix",
      kind: "reorder",
      title: "After an advisory",
      prompt: "Put the response in order.",
      lines: [
        { id: "read", label: "Read which versions are affected and which release fixes it" },
        { id: "bump", label: "Update the dependency on purpose" },
        { id: "lock", label: "Commit the new Cargo.lock" },
        { id: "test", label: "Run the tests, including the refusal tests" },
      ],
      answer: ["read", "bump", "lock", "test"],
      why: "Read the advisory, then change the version, then lock it in, then test. Skipping the read is how you bump into a different break.",
    },
  },
  {
    id: "reference",
    chapter: "master",
    title: "The reference is not a tutorial",
    minutes: 6,
    book: "https://doc.rust-lang.org/reference/",
    bookLabel: "The Rust Reference",
    summary: [
      "The reference describes the language in detail: syntax, types, coercion, the memory model as the language defines it. It is not a teaching book. You open it when the Book says the details live there, or when two sources disagree and you want the language’s own wording.",
      "You do not read it front to back to finish this desk. You know it exists, and you know it outranks a blog when the question is “what does Rust specify?”",
    ],
    samples: [{
      title: "How you use it",
      filename: "notes",
      body: "Book or Rust by Example  -> learn the idea\nstd docs                 -> the method you will call\nReference                -> the language rule, when you need the exact wording\n",
    }],
    security: "The reference is where undefined behavior is named. That section is a list of promises you must not break, not a menu of tricks. If a blog and the reference disagree about whether a pattern is allowed, the reference wins. Then you still write the safe version.",
    exercises: [
      {
        id: "ref-role",
        kind: "choice",
        prompt: "What is the reference for?",
        options: [
          { id: "exact", label: "The language’s own detailed description, when you need the exact rule." },
          { id: "first", label: "The first book a beginner reads." },
          { id: "crates", label: "Advisories against crate versions." },
        ],
        answer: "exact",
        why: "The reference is the detailed description. Beginners start with the Book. Crate advisories are RustSec.",
      },
      {
        id: "ref-disagree",
        kind: "choice",
        prompt: "A blog and the reference disagree about a language rule. Which do you follow?",
        options: [
          { id: "ref", label: "The reference." },
          { id: "blog", label: "The blog, if it has more examples." },
          { id: "both", label: "Whichever one compiles on nightly." },
        ],
        answer: "ref",
        why: "The reference is the specification-like text the language points you to. Nightly compiling is not the same as the stable rule.",
      },
    ],
    puzzle: {
      id: "ref-order",
      kind: "reorder",
      title: "Which page you open",
      prompt: "You want to call trim and you also want the precise rule for &str. Put the reading in the order you actually need.",
      lines: [
        { id: "std", label: "The std page for str::trim, to call it correctly" },
        { id: "book", label: "The Book’s slice chapter, if the borrow still feels new" },
        { id: "reference", label: "The reference, if you need the exact wording of a language rule" },
      ],
      answer: ["std", "book", "reference"],
      why: "The method page, then the Book if the idea is still new, then the reference for the precise rule. The reference is last because it is the detailed text, not the introduction.",
    },
  },
  {
    id: "nomicon",
    chapter: "master",
    title: "The Nomicon is the unsafe contract",
    minutes: 8,
    book: "https://doc.rust-lang.org/nomicon/",
    bookLabel: "The Rustonomicon",
    summary: [
      "The Rustonomicon explains the invariants that safe Rust upholds for you, and that unsafe code must uphold by hand. The headline from safe Rust still applies: you do not alias a value and mutate it at the same time. Unsafe code that breaks that can corrupt memory the rest of the program trusts.",
      "You read it before you write unsafe, not instead of the Book. This lesson does not contain an unsafe block. The contract is the point. A working unsafe snippet from a stranger is not a review.",
    ],
    samples: [{
      title: "The contract, in desk words",
      filename: "notes",
      body: "one owner, or a shared borrow, not both a writer and another reader\nno use after the owner is dropped\nunsafe code must keep those promises itself\n",
    }],
    security: "The Nomicon is a list of ways programs become undefined if those promises break. It is not a set of instructions for breaking them. If you need unsafe, keep the block small, wrap it in a safe function, and be able to say which invariant you are maintaining. If you cannot say that, you are not ready to write the block.",
    exercises: [
      {
        id: "nom-when",
        kind: "choice",
        prompt: "When do you read the Nomicon?",
        options: [
          { id: "before", label: "Before writing unsafe, after the safe language is familiar." },
          { id: "instead", label: "Instead of the Book, because it is shorter." },
          { id: "never", label: "Never. Unsafe has no rules." },
        ],
        answer: "before",
        why: "The Nomicon assumes you can read Rust. It explains the rules unsafe code must keep. It is not a beginner tutorial, and unsafe is not a free pass.",
      },
      {
        id: "nom-alias",
        kind: "choice",
        prompt: "Which situation does safe Rust reject, and unsafe code must still avoid?",
        options: [
          { id: "alias", label: "A mutable borrow living next to another borrow of the same value." },
          { id: "print", label: "Printing a number." },
          { id: "result", label: "Returning Result from a function." },
        ],
        answer: "alias",
        why: "Shared mutation through aliased borrows is the rule from chapter 4. Safe Rust will not compile it. Unsafe code that creates it anyway can corrupt memory. Printing a number and returning Result are ordinary.",
      },
    ],
    puzzle: {
      id: "nom-wrap",
      kind: "choice",
      title: "The shape of a reviewed block",
      prompt: "You have a real reason to use unsafe. How should it sit in the crate?",
      options: [
        { id: "wrap", label: "A small block inside a safe function whose invariant you can state." },
        { id: "crate", label: "unsafe on the whole crate, so you do not have to mark each site." },
        { id: "copy", label: "The longest unsafe snippet you can find, pasted in." },
      ],
      answer: "wrap",
      why: "The safe function is the boundary other code calls. The block stays small, and you can say what you are upholding. A crate-wide unsafe and a pasted snippet are how the invariant gets lost.",
    },
  },
  {
    id: "unstable",
    chapter: "master",
    title: "Nightly is an opt-in",
    minutes: 6,
    book: "https://doc.rust-lang.org/nightly/unstable-book/",
    bookLabel: "The Unstable Book",
    summary: [
      "The Unstable Book documents features that exist only on nightly, behind #![feature(...)]. They can change or disappear. Stable Rust, the toolchain this desk uses, rejects those attributes.",
      "You read that book when you are maintaining a compiler experiment or a crate that has chosen nightly on purpose. You do not switch this study machine over so one snippet will build.",
    ],
    samples: [{
      title: "terminal",
      filename: "terminal",
      body: "rustup show\n",
    }],
    security: "Nightly is not a harder-to-audit shortcut around a safety check. A feature flag does not make unsafe sound, and it does not review a dependency. If a project you join is nightly-only, that choice should be written down. Your own study repo stays stable, with the edition cargo new wrote.",
    exercises: [
      {
        id: "night-flag",
        kind: "choice",
        prompt: "What does #![feature(some_flag)] require?",
        options: [
          { id: "nightly", label: "A nightly toolchain. Stable rejects it." },
          { id: "edition", label: "edition = \"2018\" and nothing else." },
          { id: "pub", label: "pub on the crate root." },
        ],
        answer: "nightly",
        why: "Feature gates are nightly. Stable prints an error and stops. Edition and pub do not turn a feature on.",
      },
      {
        id: "night-desk",
        kind: "choice",
        prompt: "The Unstable Book shows a feature you do not need. What do you change on this desk?",
        options: [
          { id: "nothing", label: "Nothing. Stay on stable." },
          { id: "override", label: "rustup default nightly" },
          { id: "toml", label: "Add the feature to Cargo.toml and keep stable." },
        ],
        answer: "nothing",
        why: "The study toolchain stays stable. default nightly would move every new build. Cargo.toml cannot enable a nightly feature on stable.",
      },
    ],
    puzzle: {
      id: "night-reason",
      kind: "choice",
      title: "A reason that is actually a reason",
      prompt: "Which project has a written reason to be on nightly?",
      options: [
        { id: "experiment", label: "A compiler experiment whose README says it tracks nightly." },
        { id: "blog", label: "A blog snippet you want to paste into this desk." },
        { id: "secret", label: "A program that handles secrets, because nightly checks them." },
      ],
      answer: "experiment",
      why: "Nightly is for unfinished language work you have chosen. A blog snippet can be rewritten in stable. Nightly does not check secrets. Your habits do.",
    },
  },
];
