"use client"
import { useState, useEffect} from "react"
import ActionButton from "./ActionButton"
import UndoButton from "./UndoButton";

export default function TodayPanel() {
    const [data, setData] = useState(null);
    const [error, setError] = useState(null);

    function loadStatus() {
        fetch("/api/today")
        .then((res) => {
            if (!res.ok) throw new Error ("Server Said " + res.status);
           return res.json();
        })
        .then((result) => setData(result))
        .catch(() => setError("Couldn't load your data"));
    }

    useEffect (() => {
        loadStatus();
    }, []);

    if (error !== null) return <p>{error}</p>

    if (data === null) return <p>Loading...</p>

    return  (
        <div className="flex flex-col gap-2 m-6">
            <p>Sleep: {String(data.canSleep)}, Undo: {String(data.canUndo)}</p>
            <ActionButton label="Phone down, going to sleep" action="sleep" disabled={!data.canSleep} onDone={loadStatus}/>    
            <ActionButton label="I'm Awake" action="wake" onDone={loadStatus}/>
            <UndoButton label="Undo Action" disabled={!data.canUndo} onDone={loadStatus}/>
        </div>
    )
  
}