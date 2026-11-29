import pool from "../../../lib/db";

export async function GET() {
    const historyFound = await pool.query (
        "SELECT id,to_char(night_date, 'YYYY-MM-DD') AS night_date, bedtime, bedtime_source, wake_time, wake_time_source FROM sleep_logs WHERE user_id = $1 ORDER BY night_date DESC LIMIT 7" ,
        [1]
    );

    return Response.json(historyFound.rows);
}