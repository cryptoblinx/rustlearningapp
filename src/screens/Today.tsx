import { Link } from "react-router-dom";
import { DeskNote, StatusPill } from "../components/Bits.tsx";
import { PomodoroPanel } from "../components/Pomodoro.tsx";
import { StayCurrent } from "../components/StayCurrent.tsx";
import { chapters, lessons } from "../data/course.ts";
import { column, nextUp, tally } from "../lib/progress.ts";
import { useDesk } from "../lib/store.ts";

export default function Today() {
  const progress = useDesk((state) => state.lessons);
  const current = nextUp(lessons, progress);
  const counts = tally(lessons, progress);
  const chapter = chapters.find((item) => item.id === current?.chapter);
  const when = new Date().toLocaleDateString("en", { weekday: "long", month: "long", day: "numeric" });

  return (
    <>
      <p className="kicker">{when}</p>
      <h1>Today</h1>
      <p className="lede">
        {counts.solid} solid · {counts.review} in review · {counts.doing} doing · {counts.next} up next
      </p>
      {current ? (
        <Link className="continue" to={`/lesson/${current.id}`}>
          <StatusPill state={column(current, progress[current.id])} />
          <span>
            <strong>{current.title}</strong>
            <span className="muted">{chapter?.title} · {current.minutes} min</span>
          </span>
        </Link>
      ) : (
        <p className="lede">The path is solid. The stay-current card is the habit that remains.</p>
      )}
      <PomodoroPanel />
      <StayCurrent />
      <DeskNote />
    </>
  );
}
