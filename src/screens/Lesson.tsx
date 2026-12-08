import { Link, useParams } from "react-router-dom";
import { StatusPill } from "../components/Bits.tsx";
import { Chat } from "../components/Chat.tsx";
import { CodeBlock } from "../components/Code.tsx";
import { ExerciseCard } from "../components/Exercise.tsx";
import { Icon, LinkOut } from "../components/Icons.tsx";
import { chapters, lessonById } from "../data/course.ts";
import { column, reviewKind } from "../lib/progress.ts";
import { useDesk } from "../lib/store.ts";

const playground = "https://play.rust-lang.org/?version=stable&mode=debug&edition=2024";

export default function Lesson() {
  const { id } = useParams();
  const lesson = lessonById.get(id ?? "");
  const progress = useDesk((state) => state.lessons);
  const startLesson = useDesk((state) => state.startLesson);
  const markReviewed = useDesk((state) => state.markReviewed);

  if (!lesson) {
    return (
      <>
        <h1>That lesson is not on the desk</h1>
        <p><Link to="/path">Back to the path</Link></p>
      </>
    );
  }

  const state = column(lesson, progress[lesson.id]);
  const kind = reviewKind(lesson, progress[lesson.id]);
  const chapter = chapters.find((item) => item.id === lesson.chapter);
  const runnable = lesson.samples.some((sample) => sample.filename.endsWith(".rs"));

  return (
    <div className="lesson-layout">
      <article>
        <p className="kicker">
          <Link to="/path">{chapter?.title}</Link>
        </p>
        <div className="title-row">
          <h1>{lesson.title}</h1>
          <StatusPill state={state} />
        </div>
        <p className="muted">{lesson.minutes} min</p>
        {lesson.summary.map((paragraph) => <p className="prose" key={paragraph}>{paragraph}</p>)}
        {lesson.samples.map((sample) => (
          <CodeBlock key={sample.title} filename={sample.filename} body={sample.body} />
        ))}
        <aside className="security">
          <h2><Icon name="shield" />Security</h2>
          <p>{lesson.security}</p>
        </aside>
        {runnable && (
          <details className="run">
            <summary>Run it on this computer</summary>
            <ol>
              <li>Copy a sample.</li>
              <li>In a terminal: <code>cargo new agent-desk</code> then <code>cd agent-desk</code></li>
              <li>Replace <code>src/main.rs</code>, then <code>cargo run</code>.</li>
            </ol>
            <p>Or paste the same file into the <LinkOut href={playground}>Rust Playground</LinkOut>.</p>
          </details>
        )}
        {state === "next" && (
          <button type="button" className="btn" onClick={() => startLesson(lesson.id)}>I’m doing this</button>
        )}
        {kind === "due" && (
          <button type="button" className="btn ghost" onClick={() => markReviewed(lesson.id)}>I reviewed this</button>
        )}
        <h2>Exercises</h2>
        {lesson.exercises.map((exercise) => (
          <ExerciseCard key={exercise.id} lessonId={lesson.id} item={exercise} exerciseCount={lesson.exercises.length} />
        ))}
        <h2>Puzzle</h2>
        <ExerciseCard lessonId={lesson.id} item={lesson.puzzle} exerciseCount={lesson.exercises.length} puzzle />
        {state === "solid" && <p className="prose">Solid. It comes back to Review after four days, for a short look.</p>}
        <h2>Sources</h2>
        <ul className="sources">
          <li><LinkOut href={lesson.book}>{lesson.bookLabel}</LinkOut></li>
          {lesson.also?.map((link) => (
            <li key={link.href}><LinkOut href={link.href}>{link.label}</LinkOut></li>
          ))}
          {lesson.example && lesson.exampleLabel && (
            <li><LinkOut href={lesson.example}>{lesson.exampleLabel}</LinkOut></li>
          )}
          {lesson.practice && (
            <li><LinkOut href="https://github.com/rust-lang/rustlings/">{lesson.practice}</LinkOut></li>
          )}
        </ul>
      </article>
      <Chat lesson={lesson} />
    </div>
  );
}
