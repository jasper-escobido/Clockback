import pool from "../../../lib/db";
import { describeTonight } from "../../../lib/nightTimes";


export async function GET() {

    const dataFound = await pool.query (
        "SELECT id, night_date, bedtime, bedtime_source, wake_time, wake_time_source FROM sleep_logs WHERE user_id = $1 AND night_date = $2 ",
        [1, describeTonight(new Date())]
    );

    const row = dataFound.rows[0];
    const canSleep = dataFound.rows.length === 0;
    const canUndo = dataFound.rows.length > 0 && (row.bedtime_source === 'tapped' || row.wake_time_source === 'tapped');

    return Response.json({canSleep: canSleep, canUndo: canUndo})
}