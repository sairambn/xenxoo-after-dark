import { DEADLINE, EVENT_DATE, VENUE } from "./data";
import { Dive } from "./parallax";
import { everyone, face } from "./parts";

const date = EVENT_DATE
  ? new Intl.DateTimeFormat("en-IN", { dateStyle: "long", timeZone: "Asia/Kolkata" }).format(
      new Date(EVENT_DATE),
    )
  : "Date soon";

// Kept out of the home strip so it stays as it was.
const LATER_PHOTOS = [
  "ashmita",
  "giridharan",
  "gowtham",
  "jijin",
  "karthikeyan-c",
  "merlin",
  "rithika",
  "sameeha",
  "saran",
  "sharat",
  "shiva",
  "shunjay",
];

export function Hero() {
  return (
    <>
      <Dive>
        <div className="dive-title">
          <h1 id="poster-title">
            XENZO 2.O <span>After Dark</span>
          </h1>
          <p className="tamil" lang="ta">
            இந்த இரவு நம்முடையது
          </p>
          <p className="hint">Scroll to enter</p>
          <button
            type="button"
            className="skip-dive"
            onClick={() => document.querySelector(".city")?.scrollIntoView()}
          >
            Skip to missions
          </button>
        </div>
        <div className="dive-end">
          <p>Your mission starts here</p>
          <a className="btn" href="#register">
            Join the mission
            {DEADLINE && <small>by {DEADLINE}</small>}
          </a>
        </div>
      </Dive>
      <div className="poster">
        <div className="bill">
          <p>
            A technical and cultural fest from AI and ML, Jeppiaar Engineering College. Five tech
            battles, seven stage and table events.
          </p>
          <p>
            <b>{date}</b>
            {VENUE || "Venue soon"}
          </p>
          <p>
            <b>9:30 AM to 1:30 PM</b>Event timing
          </p>
        </div>
        <a className="strip" href="#crew" aria-label="Meet the crew">
          {everyone
            .filter(([, file]) => !LATER_PHOTOS.includes(file))
            .slice(0, 12)
            .map(([name, file]) => (
              <img key={name} src={face(file)} alt="" width={400} height={500} />
            ))}
        </a>
      </div>
    </>
  );
}
