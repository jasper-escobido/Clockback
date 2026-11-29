"use client"
import { useState, useEffect } from "react";

export default function HistoryList() {
    const [data, setData] = useState(null);
    const [error, setError] = useState(null);

    useEffect (() => {
        fetch("/api/history")
        .then((res) => {
            if (!res.ok) throw new Error ("Server Said " + res.status);
           return res.json();
        })
        .then((result) => setData(result))
        .catch(() => setError("Couldn't load your data"));
    }, []);

    if (error !== null) return <p>{error}</p>

    if (data === null) return <p>Loading...</p>

    return <ul>
        {data.map((night) => (
            <li key={night.id}>
                <p>Date : {night.night_date}</p>
                <p>Bedtime : {formatTime(night.bedtime, night.bedtime_source)}</p>
                <p>Waketime : {formatTime(night.wake_time, night.wake_time_source)}</p>
            </li>
        ))}
        
        </ul>

}

function formatTime(value, label) {
    if (value === null) return "Missed";
    return new Date(value).toLocaleTimeString([], {hour: "numeric", minute: "2-digit"}) + " (" + label + ")";
}