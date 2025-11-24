{{
  config(
    materialized='table'
  )
}}


WITH session_success AS (
  SELECT DISTINCT session_id 
  FROM events
  WHERE event_name = 'spot_interaction'
),
session_events AS (
  SELECT 
    e.session_id,
    STRING_AGG(e.event_name, ' → ' ORDER BY e.timestamp) as user_path,
    COUNT(*) as total_events,
    MIN(e.timestamp) as session_start,
    MAX(e.timestamp) as session_end
  FROM events e
  INNER JOIN session_success ss ON e.session_id = ss.session_id
  GROUP BY e.session_id
)
SELECT 
  user_path,
  COUNT(*) as session_count,
  AVG(total_events) as avg_events_in_path,
  AVG(EXTRACT(EPOCH FROM (session_end - session_start))) as avg_duration_seconds
FROM session_events
GROUP BY user_path
ORDER BY session_count DESC
LIMIT 20
