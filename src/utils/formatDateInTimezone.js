const formatDateInTimezone = (date, timezone) => {
  try {
    return new Intl.DateTimeFormat("en-CA", {
      timeZone: timezone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(date); // en-CA produces YYYY-MM-DD natively
  } catch {
    // Invalid timezone string — fall back to UTC
    return date.toISOString().split("T")[0];
  }
};

module.exports = formatDateInTimezone