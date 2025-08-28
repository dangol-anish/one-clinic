// app/(dashboard)/calendar/page.tsx (Next.js App Router example)
import ClinicCalendar from "@/app/components/calendar/ClinicCalendar";

export default function Page() {
  return (
    <>
      <ClinicCalendar initialView="daily" />
    </>
  );
}
