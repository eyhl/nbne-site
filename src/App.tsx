import "./App.css";

const shows = [
  {
    date: "25 Nov 2025",
    venue: "UN City",
    city: "Nordhavn, Copenhagen",
    context: "Private event",
  },
];

function App() {
  return (
    <main className="page">
      <section className="hero">
        <p className="eyebrow">Instrumental jazz from Copenhagen</p>
        <h1>NBNE</h1>
        <p className="intro">
          A new quartet by four long-time collaborators, exploring melodic,
          open and improvisational music in a more intimate format.
        </p>

        <div className="links">
          <a href="https://open.spotify.com/" target="_blank" rel="noreferrer">
            Listen
          </a>
          <a href="mailto:booking@example.com">Booking</a>
        </div>
      </section>

      <section>
        <h2>About</h2>

        <blockquote className="quote">
          <p>
            “I also like the idea about{" "}
            <strong>No Beginning and No End</strong> in life. To me, there's no
            such thing as a beginning, no such thing as an end. The closest word
            I can think of that expresses not beginning, but something more than
            beginning, is potential or to emerge.”
          </p>
          <cite>Wayne Shorter</cite>
        </blockquote>

        <p>
          NBNE is a Copenhagen-based instrumental jazz quartet playing original music
          rooted in improvisation, friendship and musical curiosity. The four members
          are childhood friends and have been playing together for more than a decade.
          During the 2020 lockdowns, they started writing music together, which became
          the beginning of their first larger project, Pangaia.
        </p>

        <p>
          With Pangaia, they played concerts around Denmark and recorded three albums
          together. NBNE is the next step in that shared musical journey: a more
          stripped-down format with a focus on strong melodies, collective dialogue and
          music that feels open and relatable.
        </p>

        <p>
          The music is shaped by the members' long friendship, their shared history and
          the wish to create something that invites people in. The band consists of:
        </p>

        <ul className="band-members">
          <li>
            <strong>Øyvind Winton</strong>, drums
          </li>
          <li>
            <strong>Troels Kaaber</strong>, upright bass / guitar
          </li>
          <li>
            <strong>Eigil Lippert</strong>, trumpet / flugelhorn
          </li>
          <li>
            <strong>Laurits Lippert</strong>, piano / keys
          </li>
        </ul>
      </section>

      <section>
        <h2>Shows</h2>

        <div className="shows-block">
          <h3>Upcoming</h3>
          <p>
            No public dates announced at the moment. For booking inquiries, please get
            in touch.
          </p>
        </div>

        <div className="shows-block">
          <h3>Selected appearance</h3>

          {shows.map((show) => (
            <article className="show" key={`${show.date}-${show.venue}`}>
              <span>{show.date}</span>
              <strong>{show.venue}</strong>
              <span>{show.city}</span>
              <span>{show.context}</span>
            </article>
          ))}
        </div>
    </section>

      <section>
        <h2>Contact</h2>
        <p>
          For booking and press inquiries:{" "}
          <a href="mailto:booking@example.com">booking@example.com</a>
        </p>
      </section>
    </main>
  );
}

export default App;