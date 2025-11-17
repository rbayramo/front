import React from "react";
import { format } from "date-fns";

export default function CalendarToolbar({
  view,
  onViewChange,
  date,
  weekRange,
  onPrev,
  onNext,
  onToday
}) {
  let label = "";
  if (view === "day") {
    label = format(date, "EEE, d MMM");
  } else if (weekRange) {
    label = `${format(weekRange.start, "d MMM")} – ${format(
      weekRange.end,
      "d MMM"
    )}`;
  }

  return (
    <div className="calendar-toolbar">
      <div className="view-switch">
        <button
          type="button"
          className={view === "day" ? "segmented active" : "segmented"}
          onClick={() => onViewChange("day")}
        >
          Gün
        </button>
        <button
          type="button"
          className={view === "week" ? "segmented active" : "segmented"}
          onClick={() => onViewChange("week")}
        >
          Həftə
        </button>
      </div>
      <div className="toolbar-buttons">
        <button type="button" className="icon-button" onClick={onPrev}>
          ‹
        </button>
        <button type="button" className="icon-button" onClick={onNext}>
          ›
        </button>
        <button type="button" className="today-pill" onClick={onToday}>
          Bu gün
        </button>
      </div>
      <div className="toolbar-date">{label}</div>
    </div>
  );
}
