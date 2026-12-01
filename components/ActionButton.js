"use client"

export default function ActionButton(props) {
  
    const handleTap = () => {
        fetch("/api/sleep", {
            method: "POST",
            headers: {"Content-type": "application/json"},
            body: JSON.stringify({action: props.action}),
        }).then(() => props.onDone());
    }

    return (
        <button type="button" className="p-6 cursor-pointer bg-blue-500" onClick={handleTap} disabled={props.disabled} >{props.label}</button>
    )
}