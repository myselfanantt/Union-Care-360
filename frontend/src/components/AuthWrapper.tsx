"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";

export default function AuthWrapper({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token && pathname !== "/login") {
      router.push("/login");
    } else {
      setAuthorized(true);
    }
  }, [pathname, router]);

  // Don't render protected pages until authorization is confirmed
  if (!authorized && pathname !== "/login") {
    return null;
  }

  return <>{children}</>;
}
