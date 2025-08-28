// app/calendar/mock-data.ts

import { EventInput } from "@fullcalendar/core";

export const calendarEvents: EventInput[] = [
  {
    id: "1",
    title: "Dr. Marcus Horizon",
    start: new Date().toISOString().substr(0, 10) + "T09:00:00",
    end: new Date().toISOString().substr(0, 10) + "T10:30:00",
    extendedProps: {
      patientName: "Boltex",
      details: "General Checkup",
      status: "Confirmed",
      color: "#E0F3FF",
      textColor: "#006599",
    },
  },
  {
    id: "2",
    title: "Dr. Maria Wilson",
    start:
      new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().substr(0, 10) +
      "T11:00:00",
    end:
      new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().substr(0, 10) +
      "T12:00:00",
    extendedProps: {
      patientName: "Rina",
      details: "Dental Cleaning",
      status: "Pending",
      color: "#FFEFE0",
      textColor: "#C44900",
    },
  },
  {
    id: "3",
    title: "Dr. Stefi Jess",
    start: new Date().toISOString().substr(0, 10) + "T14:00:00",
    end: new Date().toISOString().substr(0, 10) + "T15:30:00",
    extendedProps: {
      patientName: "Alexa",
      details: "Follow-up",
      status: "Canceled",
      color: "#FEE2E2",
      textColor: "#B91C1C",
    },
  },
  {
    id: "4",
    title: "Dr. Marcus Horizon",
    start:
      new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
        .toISOString()
        .substr(0, 10) + "T10:00:00",
    end:
      new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
        .toISOString()
        .substr(0, 10) + "T11:00:00",
    extendedProps: {
      patientName: "Jhon",
      details: "Consultation",
      status: "Confirmed",
      color: "#E0F3FF",
      textColor: "#006599",
    },
  },
];
