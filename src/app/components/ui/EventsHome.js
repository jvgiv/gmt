import React from "react";
import Image from "next/image";
import Link from "next/link";
import events from "@/data/events.js";

function EventCard({ event, featured }) {
  return (
    <div className={featured ? "event-card-featured" : "event-card"}>
      <div className="event-img-wrap">
        {/* Decorative: the event name is the heading right below */}
        <Image
          src={event.imageLink ? event.imageLink : "/sched.png"}
          alt=""
          fill
          sizes={featured ? "(max-width: 768px) 100vw, 60vw" : "(max-width: 768px) 100vw, 40vw"}
        />
        <div className="event-img-overlay" aria-hidden="true"></div>
        <div className="event-tag">Filmed by GMT</div>
      </div>
      <div className="event-body">
        <div className="event-meta">{event.date}</div>
        <h3 className="event-title">
          {event.link ? (
            <a href={event.link} className="event-title-link">
              {event.name}
            </a>
          ) : (
            event.name
          )}
        </h3>
        <p className="events-home-loc">{event.location}</p>
        <p className="event-excerpt">{event.desc}</p>
      </div>
    </div>
  );
}

export default function EventsHome() {
  const [firstEvent, secondEvent] = events;

  return (
    <div className="events">
      <div className="events-inner">
        <div className="events-header reveal">
          <div>
            <div className="section-label">On the Calendar</div>
            <h2 className="section-title">
              Upcoming
              <br />
              Events
            </h2>
          </div>
          <Link href="/events" className="btn-secondary">
            All Events
          </Link>
        </div>
        <div className="events-grid reveal">
          {firstEvent && <EventCard event={firstEvent} featured />}
          {secondEvent && <EventCard event={secondEvent} />}
        </div>
      </div>
    </div>
  );
}
