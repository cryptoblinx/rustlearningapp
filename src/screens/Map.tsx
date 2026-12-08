import { DeskNote } from "../components/Bits.tsx";
import { Icon, LinkOut } from "../components/Icons.tsx";
import { stages } from "../data/course.ts";

export default function Map() {
  return (
    <>
      <p className="kicker">rust-lang.org/learn</p>
      <h1>Map</h1>
      <p className="lede">
        The official path has three stages. This desk teaches all three: the Book, then the docs you grow into, then the reference, unsafe, and nightly. Every lesson keeps a defensive lens.
      </p>
      {stages.map((stage) => (
        <section key={stage.id} className={`stage ${stage.open ? "open" : "locked"}`}>
          <h2>
            <Icon name={stage.open ? "book" : "lock"} />
            {stage.title}
            {!stage.open && <span className="muted">Lessons later</span>}
          </h2>
          <p>{stage.blurb}</p>
          <ul>
            {stage.links.map((link) => (
              <li key={link.href}>
                <LinkOut href={link.href}>{link.title}</LinkOut>
                <span className="muted">{link.note}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <DeskNote />
    </>
  );
}
