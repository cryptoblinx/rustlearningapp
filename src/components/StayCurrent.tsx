import { todayKey, useDesk } from "../lib/store.ts";
import { Icon } from "./Icons.tsx";
import { LinkOut } from "./Icons.tsx";

export function StayCurrent() {
  const draft = useDesk((state) => state.stayDraft);
  const doneOn = useDesk((state) => state.stayCurrentOn);
  const toggle = useDesk((state) => state.toggleStay);
  const today = todayKey();
  const show = draft.date === today ? draft : { date: today, rustup: false, rustsec: false };
  const done = doneOn === today;

  return (
    <section className={`stay ${done ? "done" : "due"}`} aria-labelledby="stay-heading">
      <div className="stay-title">
        <h2 id="stay-heading">
          <Icon name={done ? "check" : "alert"} />
          Stay current
        </h2>
        <p>{done ? "Done for today." : "Two small checks. They come back tomorrow."}</p>
      </div>
      <label className="check">
        <input type="checkbox" checked={show.rustup} onChange={() => toggle("rustup")} />
        <span>I ran <code>rustup update</code></span>
      </label>
      <label className="check">
        <input type="checkbox" checked={show.rustsec} onChange={() => toggle("rustsec")} />
        <span>
          I glanced at <LinkOut href="https://rustsec.org">RustSec</LinkOut>
        </span>
      </label>
    </section>
  );
}
