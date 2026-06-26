# Final package for onboarding Tasks 1–4

This ZIP contains the code changes for:

## Task 1 — rSERVER backend
Folder: `Task1_and_Task4_rSERVER_backend/`

Changed:
- `CommBank-Server/Models/Goal.cs`
  - Added optional `Icon` field: `public string? Icon { get; set; }`

Also included:
- `Task1_server_response_sample.json`
  - Example response that includes `"icon": "🤺"`.

## Task 2 — rWEB frontend icon UI
Folder: `Task2_and_Task3_rWEB_frontend_changes/`

Included files:
- `src/types/Goal.ts`
- `src/components/EmojiPicker.tsx`
- `src/modules/goals/components/GoalIcon.tsx`
- `src/modules/goals/components/GoalCard.tsx`
- `src/modules/goals/components/GoalManager.tsx`

These include:
- optional `icon` field on `Goal`
- emoji picker wrapper
- add/change icon UI
- goal icon display

## Task 3 — Backend + frontend persistence
Folder: `Task2_and_Task3_rWEB_frontend_changes/`

Included:
- `src/api/lib.ts`
  - `updateGoal(goalId, updatedGoal)` PUT request
- `GoalManager.tsx`
  - `pickEmojiOnClick` now calls `updateGoalApi(props.goal.id, updatedGoal)`

## Task 4 — xUnit tests
Folder: `Task1_and_Task4_rSERVER_backend/`

Changed:
- `CommBank.Tests/GoalControllerTests.cs`
  - Added `GetForUser` test that:
    - asserts result is not null
    - checks each result is assignable from `Goal`
    - checks each result has expected `UserId`

## Important
This package contains the full backend repo because it was uploaded in this chat.
For rWEB, this package contains the frontend changed files only, because the full rWEB repo was not uploaded. Copy these files into the same paths in your forked `commbank-web` repository, then run:
- `npm install emoji-mart@3.0.1`
- `npm install`
- `npm run start`

Then commit, push, and create the pull request.
