"use client";

import CountUp from "react-countup";

interface CountUpNumberProps {
  value: number;
  suffix?: string;
}

// Counts up once, when the number scrolls into view.
const CountUpNumber = ({ value, suffix = "" }: CountUpNumberProps) => (
  <CountUp end={value} suffix={suffix} duration={2.2} enableScrollSpy scrollSpyOnce />
);

export default CountUpNumber;
