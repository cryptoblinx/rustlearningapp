import { useState } from "react";

export function CodeBlock({ filename, body }: { filename: string; body: string }) {
  const [note, setNote] = useState("");
  return (
    <figure className="code">
      <figcaption>
        <span>{filename === "terminal" ? "Terminal" : filename}</span>
        <button
          type="button"
          onClick={() => {
            const clipboard = navigator.clipboard;
            if (!clipboard) {
              setNote("Select the text and copy it.");
              return;
            }
            void clipboard.writeText(body).then(
              () => {
                setNote("Copied");
                window.setTimeout(() => setNote(""), 1500);
              },
              () => setNote("Select the text and copy it."),
            );
          }}
        >
          {note || "Copy"}
        </button>
      </figcaption>
      <pre><code>{body}</code></pre>
    </figure>
  );
}
