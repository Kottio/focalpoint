# Analytics Tracking Events

### Discovery

```typescript
track("clear_categories", {});

track("selected_category", {
  category: cat,
  categories: selectedCategory,
});
```

```typescript
track("searched_location", {
  loc_name: query,
});
```

```typescript
// Refresh spots list
track("refresh_spots");
```

```typescript
// Generic spot selection
track("selected_spot", {
  spotId: spotId,
});

// From full drawer view
track("selected_spot", {
  spotId: spot.id,
  origin: "drawer_full",
});

// From small drawer view
track("selected_spot", {
  spotId: spot.id,
  origin: "drawer_small",
});

// From profile - user's own spots
track("selected_spot", {
  spotId: spot.id,
  origin: "profile_spots",
  userId: spot.user.id,
});

//From Maps
track("selected_spot", {
  spotId: spot.id,
  origin: "map",
});

// From profile - saved spots
track("selected_spot", {
  spotId: spot.id,
  origin: "profile_saved_spot",
});
```

### Profile Views

```typescript
// User viewing their own profile
track("view_own_Profile", {});

// User viewing another user's profile
track("viewOtherProfile", {
  profileId: userId,
});
```

---

### Spot Interactions

```typescript
track("spot_interaction", {
  spotId: selectedLocation.id,
  interaction: "add_photos",
  status: "started",
});
```

```typescript
track("spot_interaction", {
  spotId: selectedLocation.id,
  interaction: "toggleSave",
  status: !selectedLocation.isSaved,
});
```

```typescript
track("spot_interaction", {
  spotId: selectedLocation.id,
  interaction: "get_direction",
});
```

track({"spot_selected"},
{spotId : spot.id, origins: "drawer full"})
track({"spot_selected"}, {spotId : spot.id, origins: "drawer small"})
track({"spot_selected"}, {spotId : spot.id, origins: "profile" profileId: userProfile.id})
