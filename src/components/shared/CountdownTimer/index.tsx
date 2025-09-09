"use client";
import React, { useEffect, useState } from "react";
import "./countdown.scss";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const CountdownTimer = ({ targetDate }: { targetDate: string }) => {
  const parseTargetDate = (dateString: string): Date => {
    const [day, month, year] = dateString.split("/").map(Number);
    return new Date(year, month - 1, day); // tháng tính từ 0
  };

  const target = parseTargetDate(targetDate);

  const calculateTimeLeft = (): TimeLeft => {
    const difference = +target - +new Date();
    let timeLeft: TimeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / (1000 * 60)) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }

    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <div className="countdown-container">
      {Object.entries(timeLeft).map(([label, value], index, array) => (
        <div className="countdown-item" key={label}>
          <span className="countdown-number">
            {value.toString().padStart(2, "0")}
          </span>
          <span className="countdown-label">
            {label === "days"
              ? "Days"
              : label === "hours"
              ? "Hrs"
              : label === "minutes"
              ? "Mins"
              : "Secs"}
          </span>
        </div>
      ))}
    </div>
  );
};

export default CountdownTimer;
