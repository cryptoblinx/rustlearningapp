import { Link } from "react-router-dom";
import { StayCurrent } from "../components/StayCurrent.tsx";
import { lessons } from "../data/course.ts";
import type { Column } from "../lib/progress.ts";
import { column, columnLabel, reviewKind } from "../lib/progress.ts";
import { useDesk } from "../lib/store.ts";
import { Icon } from "../components/Icons.tsx";

const columns: Column[] = ["next", "doing", "review", "solid"];

export default function Board() {
  const progress = useDesk((state) => state.lessons);
  const markReviewed = useDesk((state) => state.markReviewed);

  return (
    <>
      <p className="kicker">Lesson queue</p>
      <h1>Board</h1>
      <p className="lede">Cards move when you start a lesson, finish the exercises, and clear the puzzle. A solid lesson returns here after four days.</p>
      <StayCurrent />
      <div className="board">
        {columns.map((name) => {
          const cards = lessons.filter((lesson) => column(lesson, progress[lesson.id]) === name);
          return (
            <section key={name} className={`column ${name}`} aria-labelledby={`col-${name}`}>
              <h2 id={`col-${name}`}>
                <Icon name={name === "solid" ? "check" : name === "review" ? "alert" : name === "doing" ? "play" : "next"} />
                {columnLabel[name]}
                <span>{cards.length}</span>
              </h2>
              {cards.map((lesson) => {
                const kind = reviewKind(lesson, progress[lesson.id]);
                return (
                  <article key={lesson.id} className="board-card">
                    <Link to={`/lesson/${lesson.id}`}>{lesson.title}</Link>
                    {kind === "puzzle" && <p className="muted">Puzzle left</p>}
                    {kind === "due" && (
                      <button type="button" className="btn ghost" onClick={() => markReviewed(lesson.id)}>
                        I reviewed this
                      </button>
                    )}
                  </article>
                );
              })}
            </section>
          );
        })}
      </div>
    </>
  );
}
