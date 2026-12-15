"use client";

import { Calendar } from "eclipse/components/ui/calendar";
import { useState } from "react";

export const CalendarExample = () => {
  const [day, setDay] = useState<Date>();
  return <Calendar mode="single" onSelect={setDay} selected={day} />;
};
