"use client";

import React, { useEffect, useState } from "react";
import { AdminAuthGate } from "@/components/admin/AdminAuthGate";
import { AdminShell } from "@/components/admin/AdminShell";

const AUTH_SESSION_KEY = "psychkeys_demo_admin_authed";

export default function AdminPage() {
  const [checked, setChecked] = useState(false);
  const [authed, setAuthed] = useState(false);

  useEffect(() => {
    try {
      setAuthed(window.sessionStorage.getItem(AUTH_SESSION_KEY) === "1");
    } catch {
      setAuthed(false);
    }
    setChecked(true);
  }, []);

  const handleAuthenticated = () => {
    try {
      window.sessionStorage.setItem(AUTH_SESSION_KEY, "1");
    } catch {
      // ignore storage errors
    }
    setAuthed(true);
  };

  const handleSignOut = () => {
    try {
      window.sessionStorage.removeItem(AUTH_SESSION_KEY);
    } catch {
      // ignore storage errors
    }
    setAuthed(false);
  };

  if (!checked) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FAF8F2]">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#879B83] border-t-[#263B32]" />
      </div>
    );
  }

  if (!authed) {
    return <AdminAuthGate onAuthenticated={handleAuthenticated} />;
  }

  return <AdminShell onSignOut={handleSignOut} />;
}
