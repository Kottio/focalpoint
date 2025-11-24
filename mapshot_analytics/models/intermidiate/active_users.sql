{{
  config(
    view='view'
  )
}}

SELECT distinct u.id,count(distinct e.id) as count_events 
FROM users u 
  inner join events e 
  on e.user_id = u.id
  where e.timestamp > (NOW() - INTERVAL '30 day')
group by u.id 
having count(distinct e.id) > 10 