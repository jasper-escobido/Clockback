import pool from "../../../lib/db";
import { describeTonight } from "../../../lib/nightTimes";


export async function POST() {

    
       
    const dataFound = await pool.query (
        "SELECT id, night_date, bedtime, bedtime_source, wake_time, wake_time_source FROM sleep_logs WHERE user_id = $1 AND night_date = $2 ",
        [1, describeTonight(new Date())]
    );

    if (dataFound.rows.length === 0) {
        return Response.json({error: "No recent time found"}, {status: 404});
    }

    const row = dataFound.rows[0];

    if (row.wake_time_source === 'tapped') {
        if (row.bedtime === null) {
            await pool.query("DELETE FROM sleep_logs WHERE id = $1", [row.id]);
        } else {
            await pool.query ("UPDATE sleep_logs SET wake_time = NULL, wake_time_source = NULL WHERE id = $1", [row.id]);
        }
        return Response.json("ok");
        
    } else if (row.bedtime_source === 'tapped') {
        if (row.wake_time === null) {
            await pool.query("DELETE FROM sleep_logs WHERE id = $1", [row.id]);
        } else {
            await pool.query ("UPDATE sleep_logs SET bedtime = NULL, bedtime_source = NULL WHERE id = $1", [row.id]);
        }
        return Response.json("ok");
    } else {
        return Response.json({error: "nothing to undo"}, {status: 404});
    }
}