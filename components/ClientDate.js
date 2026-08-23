"use client";

import { useState, useEffect } from "react";

const LEGAL_DATE_OPTIONS = {
  year: "numeric",
  month: "long",
  day: "numeric",
};

/**
 * Renders a locale-formatted date only after mount so server and client never disagree.
 */
export default function ClientDate({ locale = "de-DE", className }) {
  const [formatted, setFormatted] = useState("");

  useEffect(() => {
    setFormatted(new Date().toLocaleDateString(locale, LEGAL_DATE_OPTIONS));
  }, [locale]);

  return <span className={className}>{formatted}</span>;
}
