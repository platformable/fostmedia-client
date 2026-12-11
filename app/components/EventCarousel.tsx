"use client"

import React, { useRef, useState } from "react"
import { getEvents } from "@/utils/getPosts"

import sectionBadge, { SectionBadgeProps as type } from "./SectionBadge"

type EventData = {
  id: number
  Date: string
  EndDate?: string | null
  Title: string
  eventLocation: string
  Background_image: { formats: { medium: { url: string } } }
  Event_url: string
}

const apiData = [
  {
    id: 1,
    dateDays: "30-1",
    dateMonths: "SEP/OCT",
    eventName: "FOST",
    eventLocation: "London",

    skylineImage: "/apidays-india-bg.png",
    link: "/fost-london",
  },
  {
    id: 2,
    dateDays: "9-10",
    dateMonths: "SEP",
    eventName: "FOST",
    eventLocation: "Toronto",
    skylineImage: "/apidays-india-bg.png",
    link: "/fost-toronto",
  },
  {
    id: 3,
    dateDays: "19-20",
    dateMonths: "AUG",
    eventName: "FOST",
    eventLocation: "India",
    skylineImage: "/apidays-india-bg.png",
    link: "/fost-india",
  },
  {
    id: 4,
    dateDays: "28-29",
    dateMonths: "OCT",
    eventName: "FOST",
    eventLocation: "Australia",
    skylineImage: "/apidays-india-bg.png",
    link: "/fost-australia",
  },
  {
    id: 5,
    dateDays: "30-1",
    dateMonths: "SEP/OCT",
    eventName: "FOST",
    eventLocation: "London",

    skylineImage: "/apidays-india-bg.png",
    link: "/fost-london",
  },
  {
    id: 6,
    dateDays: "9-10",
    dateMonths: "SEP",
    eventName: "FOST",
    eventLocation: "Toronto",
    skylineImage: "/apidays-india-bg.png",
    link: "/fost-toronto",
  },
  {
    id: 7,
    dateDays: "19-20",
    dateMonths: "AUG",
    eventName: "FOST",
    eventLocation: "India",
    skylineImage: "/apidays-india-bg.png",
    link: "/fost-india",
  },
  {
    id: 8,
    dateDays: "28-29",
    dateMonths: "OCT",
    eventName: "FOST",
    eventLocation: "Australia",
    skylineImage: "/apidays-india-bg.png",
    link: "/fost-australia",
  },
]

const MONTHS = [
  "JAN", "FEB", "MAR", "APR", "MAY", "JUN",
  "JUL", "AUG", "SEP", "OCT", "NOV", "DEC",
]

// Parses "YYYY-MM-DD" without timezone shifts
const parseDate = (value?: string | null) => {
  const match = value?.match(/^(\d{4})-(\d{2})-(\d{2})/)
  if (!match) return null
  return { year: match[1], month: MONTHS[Number(match[2]) - 1], day: Number(match[3]) }
}

// With EndDate: "13-14" / "APR" (or "30-1" / "SEP/OCT"). Without: "2027" / "JUN"
const formatEventDate = (start?: string | null, end?: string | null) => {
  const s = parseDate(start)
  if (!s) return { top: "", bottom: "" }
  const e = parseDate(end)
  if (!e) return { top: s.year, bottom: s.month }
  if (s.month === e.month && s.day === e.day) {
    return { top: String(s.day), bottom: s.month }
  }
  return {
    top: `${s.day}-${e.day}`,
    bottom: s.month === e.month ? s.month : `${s.month}/${e.month}`,
  }
}

// --- EVENT CARD COMPONENT ---
const EventCard = ({ event }: { event: EventData }) => {
  const { top, bottom } = formatEventDate(event.Date, event.EndDate)
  return (
    <div className="relative flex flex-col shrink-0 w-full md:w-[calc(50%-8px)] lg:w-[calc(25%-12px)] h-[320px]   bg-[#102942] overflow-hidden snap-start transition-transform  rounded-xl border border-[#FF5900]">
      {/* Background Image */}
      <a href={event.Event_url} target="_blank" rel="noopener noreferrer">
        <div
          className="absolute inset-0 w-full h-full bg-cover bg-bottom bg-no-repeat z-0"
          style={{
            backgroundImage: `url(${event.Background_image?.formats?.medium?.url})`,
          }}
        />

        {/* Top Section: Date & Title */}
        <div className="relative z-10 flex items-start gap-4 p-6 pointer-events-none">
          <div className="flex flex-col text-[#F4F4F5] font-light tracking-wide">
            <span className="text-xl leading-tight">{top}</span>
            <span className="text-sm leading-tight mt-1">{bottom}</span>
          </div>

          <div className="w-[1px] h-10 bg-white/20 mt-1"></div>

          <div className="flex flex-col main-color font-semibold tracking-wide">
            <span className="text-lg leading-tight">{event.Title}</span>
            <span className="text-lg leading-tight">{event.eventLocation}</span>
          </div>
        </div>
      </a>
      {/* Bottom Footer */}
      <a
        href={event.Event_url}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute bottom-0 left-0 w-full p-6 flex justify-between items-center text-white/90 z-10 hover:text-white transition-colors"
      >
        <span className="text-sm font-medium tracking-wide">Event Info</span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="currentColor"
          className="w-5 h-5"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
          />
        </svg>
      </a>
    </div>
  )
}

// --- MAIN CAROUSEL COMPONENT ---
export default function EventCarousel() {
  const [events, setEvents] = useState<EventData[]>([])

  React.useEffect(() => {
    const fetchEvents = async () => {
      const eventsData = await getEvents()
      setEvents(eventsData)
    }
    fetchEvents()
  }, [])

  const scrollContainerRef = useRef<HTMLDivElement>(null)

  // Scroll function for arrows
  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      // Scroll by the exact width of the visible container
      const { clientWidth } = scrollContainerRef.current
      const scrollAmount = direction === "left" ? -clientWidth : clientWidth

      scrollContainerRef.current.scrollBy({
        left: scrollAmount,
        behavior: "smooth",
      })
    }
  }

  return (
    <section className="py-8 px-4 md:px-8 bg-black">
      <div className="w-full   flex justify-center overflow-hidden">
        <div className="relative w-full max-w-[1280px] 2">
          <div className="mb-8">
            {sectionBadge({
              icon: "/community-icon.svg",
              label: "IN-PERSON AT FOST",
            })}

            <h2 className="text-white font-semibold text-3xl md:text-4xl ">
              Join us in-person at our global community events
            </h2>
          </div>{" "}
          {/* Increased padding to make room for arrows */}
          {/* Left Arrow */}
          <button
            onClick={() => scroll("left")}
            className="absolute left-0 top-2/3 -translate-y-1/2 z-20 flex items-center justify-center w-10 h-10 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors backdrop-blur-sm"
            aria-label="Scroll left"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-5 h-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 19.5L8.25 12l7.5-7.5"
              />
            </svg>
          </button>
          {/* Scroll Container */}
          <div
            ref={scrollContainerRef}
            className="flex gap-4 overflow-x-auto snap-x snap-mandatory hide-scrollbar pb-4"
          >
            {events?.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
          {/* Right Arrow */}
          <button
            onClick={() => scroll("right")}
            className="absolute right-0 top-2/3 -translate-y-1/2 z-20 flex items-center justify-center w-10 h-10 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors backdrop-blur-sm"
            aria-label="Scroll right"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-5 h-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M8.25 4.5l7.5 7.5-7.5 7.5"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}
