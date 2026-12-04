import pool from "../../../lib/db";
import { describeTonight, describeYesterday } from "../../../lib/nightTimes";

const MAX_BEDTIME_AGE = 48 * 60 * 60 * 1000

export async function GET() {
    const now = new Date()

    const dataFound = await pool.query (
        "SELECT id, night_date, bedtime, bedtime_source, wake_time, wake_time_source FROM sleep_logs WHERE user_id = $1 AND night_date = $2 ",
        [1, describeTonight(now)]
    );

    const recentFound = await pool.query (
        "SELECT bedtime, wake_time FROM sleep_logs WHERE user_id = $1 ORDER BY night_date DESC LIMIT 1",
        [1]
    );

    const yesterdayFound = await pool.query (
        "SELECT id FROM sleep_logs WHERE user_id = $1 AND night_date = $2",
        [1, describeYesterday(now)]
    );

    const row = dataFound.rows[0];
    const canSleep = dataFound.rows.length === 0;
    const canUndo = dataFound.rows.length > 0 && (row.bedtime_source === 'tapped' || row.wake_time_source === 'tapped');
    const waitingForWake = recentFound.rows.length > 0 && (recentFound.rows[0].bedtime !== null && recentFound.rows[0].wake_time === null) && (now - recentFound.rows[0].bedtime) < MAX_BEDTIME_AGE;
    const yesterdayMissing = yesterdayFound.rows.length === 0; 
    const canWake = waitingForWake || yesterdayMissing;

    return Response.json({canSleep: canSleep, canUndo: canUndo, canWake: canWake})
}