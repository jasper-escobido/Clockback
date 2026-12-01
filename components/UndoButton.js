"use client"

export default function UndoButton(props) {
  
    const handleTap = () => {
        fetch("/api/undo", {
            method: "POST",
        }).then(() => props.onDone());
    }

    return (
        <button type="button" className="p-6 cursor-pointer bg-blue-500" onClick={handleTap} disabled={props.disabled} >{props.label}</button>
    )
}