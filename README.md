# Crumb — Personal Recipe Book

Crumb is a cross-platform app for organizing your own recipes. Browse dishes, view ingredients and instructions, create/edit recipes and save favorites.

## Run locally

```bash
npm install
npx expo start
```

Open the project in Expo Go (Expo SDK 58). Check types with `npx tsc --noEmit`.

## Implemented

- [x] Typed mock data and reusable recipe cards
- [x] Search, category filters and responsive layouts
- [x] Automatic light/dark theme and safe areas
- [x] Home and Saved tabs with working favorites
- [x] Dynamic recipe detail route
- [x] Add/edit recipe modal with field validation
- [x] Delete recipe with confirmation
- [x] Shared recipe state using React Context

## Not yet implemented

- [ ] Persistent local storage: new recipes and favorites reset when the app reloads
- [ ] Supabase authentication and database
- [ ] Camera/photo library uploads (form currently accepts optional photo URL)
- [ ] Final Android APK and branded icon/splash

## Project design

Matches the Week 3 Crumb proposal: Home / Recipe List, Recipe Detail, Add / Edit Recipe and Favorites / Saved. Login / Sign Up is planned for the backend/authentication milestone.

## Lab 5 screenshots

Capture real screenshots from the running app and save them as `docs/home-light.png` and `docs/home-dark.png`.
