# Crumb — Personal Recipe Book

Crumb is a React Native + Expo app for managing recipes. You can browse dishes, see ingredients and steps, add and edit recipes, and save your favorites.

## Run locally

```bash
npm install
npx expo start -c
npx tsc --noEmit
```

The project targets Expo SDK 58 and Expo Go. Open it on a phone to check the native tab bar, modal and keyboard behavior.

## Implemented (Labs 4–9)

- [x] TypeScript `Recipe` data type and mock recipes
- [x] Light/dark theme, responsive layout and safe areas
- [x] **Lab 6:** FlatList (1/2/3 columns), header summary, empty/loading/error states, retry, pull-to-refresh, category filters, Newest/Longest sorting, long-press delete, accessible cards
- [x] **Lab 7:** About screen, dynamic `/recipe/[id]` route, recipe-name header, back behavior, unknown-id and unmatched-address screens
- [x] **Lab 8:** Native Home/Saved tabs, a nested Stack in each tab, Add Recipe modal over the tabs, route groups
- [x] **Lab 9:** Reusable FormField and RecipeForm, controlled values, suitable keyboards, Next-chain, category choice, optional-notes switch, pure validation with field errors, keyboard avoiding, asynchronous save with duplicate-submit guard, editing with the same form

## Recipe form plan (Lab 9 Task 1)

| Field | Input | Keyboard | Rule |
|---|---|---|---|
| Name | Text | Default | Not blank |
| Category | Choice chips | None | Choose one of four categories |
| Ingredients | Multiline text | Default | At least one line |
| Instructions | Multiline text | Default | At least one step |
| Photo URL | Text (optional) | URL | Blank or an image URL |
| Notes | Switch and optional multiline | Default | Only submitted if enabled |
| Cooking time (minutes) | Number | Decimal | Positive; `11,5` accepted as 11.5 |
| Servings | Number | Number pad | Positive whole number |

## Important: screenshots and device tests

Add actual device screenshots to `docs/` and link them here after testing:

- `docs/home-light.png`
- `docs/home-dark.png`
- `docs/saved-tab.png`
- `docs/recipe-details.png`

Check the Home list and Saved tab in light and dark mode. Open recipe details, tap Back, test the modal's Cancel and create actions (including swipe-down on iOS), validate an empty form, check keyboard focus/visibility and save/edit a recipe. Also verify error/retry by temporarily calling `refreshRecipes({fail:true})` in the list, then undo it before committing. For Lab 6's performance exercise, temporarily generate 200 sample items and remove the stress-test data afterward.

## Limitations / upcoming milestones

This is a **mock API backed by in-memory recipe data**, not a backend. Changes reset after restarting the app. Supabase login/database, local persistence, camera/photo-library uploads and the final Android APK are planned for later milestones.
