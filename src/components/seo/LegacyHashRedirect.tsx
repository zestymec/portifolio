"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

const LEGACY_HASH_ROUTES: Record<string, string> = {
  "#experience": "/experience",
  "#skills": "/skills",
  "#education": "/education",
};

export function LegacyHashRedirect() {
  const router = useRouter();

  useEffect(() => {
    const target = LEGACY_HASH_ROUTES[window.location.hash];
    if (target) {
      router.replace(target);
    }
  }, [router]);

  return null;
}
