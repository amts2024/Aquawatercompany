"use client";

import { useState } from "react";
import AdminLoginPage from "./login/page";
import AdminDashboard from "./dashboard/page";

export default function AdminPage() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    if (!isLoggedIn) {
        return <AdminLoginPage onLogin={() => setIsLoggedIn(true)} />;
    }

    return <AdminDashboard onLogout={() => setIsLoggedIn(false)} />;
}


