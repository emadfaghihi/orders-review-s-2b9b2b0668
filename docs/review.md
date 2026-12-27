# Project conventions and review workflow

## Where to look

- The [orders page](../apps/web/src/app/page.tsx) handles user interactions and displays the results.
- The [data access library](../libs/data-access/src/lib/data-access.ts) defines the order types, API calls, and query keys. Use TanStack Query for server data and keep the user's selection in UI state.
- The [UI library](../libs/ui/src/index.ts) provides shared components. Keep the UI and data access libraries independent. Import them through `@orders/ui` and `@orders/data-access` in the app.
- The [mock API](../apps/web/src/app/api/orders/route.ts) stores the current order status. Compare its responses with what the dashboard displays.

## Review the change

Use the [ticket](../TICKET.md) to check the expected behavior. On GitHub, open **Files changed** in the pull request. To inspect the same changes locally, run this command from the repository root.

```sh
git diff main...feature/bulk-order-processing
```

Run the checks relevant to your review from the same directory.

```sh
npm test
npm run lint
npm run typecheck
npm run build
```

## Submit your review

Leave up to three comments on the pull request. For each issue, point to the relevant code, explain the impact on the user, and describe how to verify the fix. If a requirement is missing from the diff, mention it in your review summary.

State whether you would merge the change and explain your decision.
