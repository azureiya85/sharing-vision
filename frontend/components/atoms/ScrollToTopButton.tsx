"use client";

import Button from "@/components/atoms/Button";
import { ArrowUp } from "lucide-react";

export default function ScrollToTopButton() {
  const handleScroll = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <Button variant="secondary" onClick={handleScroll}>
      <ArrowUp size={16} aria-hidden="true" />
      Back to Top
    </Button>
  );
}
