import { Link } from "react-router-dom";
import { DeskNote, StatusPill } from "../components/Bits.tsx";
import { LinkOut } from "../components/Icons.tsx";
import { chapters, lessons } from "../data/course.ts";
import { column } from "../lib/progress.ts";
import { useDesk } from "../lib/store.ts";

export default function Path() {
  const progress = useDesk((state) => state.lessons);
  return (
    <>
      <p className="kicker">Start, Grow, and Master</p>
      <h1>Path</h1>
      <p className="lede">Short lessons, two checks, and one puzzle. Each one links to the official page.</p>
      {chapters.map((chapter) => (
        <section key={chapter.id} className="chapter">
          <header>
            <h2>{chapter.title}</h2>
            <p>{chapter.blurb}</p>
            <LinkOut href={chapter.book}>Official chapter</LinkOut>
          </header>
          <ol className="lesson-list">
            {lessons.filter((lesson) => lesson.chapter === chapter.id).map((lesson) => (
              <li key={lesson.id}>
                <Link to={`/lesson/${lesson.id}`}>
                  <StatusPill state={column(lesson, progress[lesson.id])} />
                  <span className="lesson-name">{lesson.title}</span>
                  <span className="muted">{lesson.minutes} min</span>
                </Link>
              </li>
            ))}
          </ol>
        </section>
      ))}
      <DeskNote />
    </>
  );
}
