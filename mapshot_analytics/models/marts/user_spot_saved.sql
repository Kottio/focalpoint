{{
  config(
    view='table'
  )
}}


SELECT u.id, count(distinct(sp."spotId")) from users u 
  inner join {{ref('active_users')}} au on au.id = u.id 
  inner join "SavedSpot" sp on sp."userId" = u.id 
group by u.id










