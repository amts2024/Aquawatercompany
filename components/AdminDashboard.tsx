"use client";

import { useEffect, useState } from "react";

interface Enquiry {
    id: string;
    name: string;
    email: string;
    phone: string;
    message: string;
    createdAt: string;
}

export default function AdminDashboard({
    onLogout,
}: {
    onLogout: () => void;
}) {
    const [data, setData] = useState<Enquiry[]>([]);
    const [loading, setLoading] = useState(false);

    const fetchData = async () => {
        setLoading(true);
        try {
            const res = await fetch("/api/contact?secret=admin123");
            const json = await res.json();
            setData(json.enquiries || []);
        } catch {
            alert("Error fetching data");
        }
        setLoading(false);
    };

    useEffect(() => {
        fetchData();
    }, []);

    return (
        <div className="min-h-screen bg-gray-950 text-white p-6">
            <div className="flex justify-between mb-6">
                <h1 className="text-xl font-bold">Dashboard</h1>
                <button onClick={onLogout} className="text-red-400">
                    Logout
                </button>
            </div>

            {loading ? (
                <p>Loading...</p>
            ) : (
                <table className="w-full text-sm border border-gray-800">
                    <thead>
                        <tr className="bg-gray-900">
                            <th className="p-2">Name</th>
                            <th>Email</th>
                            <th>Phone</th>
                            <th>Message</th>
                        </tr>
                    </thead>

                    <tbody>
                        {data.map((e) => (
                            <tr key={e.id} className="border-t border-gray-800">
                                <td className="p-2">{e.name}</td>
                                <td>{e.email}</td>
                                <td>{e.phone}</td>
                                <td>{e.message}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}
