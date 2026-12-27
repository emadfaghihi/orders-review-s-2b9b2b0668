# Filter orders and update their status in bulk

The operations team wants to select several pending orders and move them to **Processing** in a single action.

## Acceptance criteria

1. Users can filter the list by status and select multiple pending orders. Changing the filter clears the selection.
2. When users choose **Start processing** (شروع پردازش), show the number of selected orders and the new status. Users can confirm or cancel using the keyboard. Send the update request only after they confirm.
3. If any selected order is no longer pending when the API receives the request, reject the entire update. The interface explains why the request failed.
4. After a successful update, the list and the status counts reflect the saved changes without a page reload.

## Review request

A teammate used a coding agent to prepare this change. Review the implementation and its tests against the criteria above. Leave up to three comments on the pull request. Explain whether you would merge it and how you would verify the most important fix.
