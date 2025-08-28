// app/(dashboard)/calendar/page.tsx (Next.js App Router example)
import ClinicCalendar from "@/app/components/calendar/ClinicCalendar";

export default function Page() {
  return (
    <div style={{ padding: 20 }}>
      <ClinicCalendar initialView="weekly" />
    </div>
  );
}
