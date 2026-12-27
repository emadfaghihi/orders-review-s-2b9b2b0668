# Run the dashboard locally

## Check out the feature branch

The default branch, `main`, shows the original order list. To review the filters and bulk action, switch to the feature branch. Use Node.js 24 and npm. The project installs Nx locally.

Run these commands from the repository root.

```sh
git switch feature/bulk-order-processing
node --version
npm ci
```

## Choose a dataset

The Next.js app serves a mock API. By default, the `preview` dataset contains three orders, with just one pending. Use the `review` dataset to test bulk updates.

On a fresh checkout, copy the [example configuration](../apps/web/.env.example) into the app directory.

```sh
cp apps/web/.env.example apps/web/.env.local
```

In PowerShell, use `Copy-Item apps/web/.env.example apps/web/.env.local`. If the file already exists, set `ORDERS_DATASET=review` in it. Git ignores the local file.

Start the development server from the repository root. If it is already running, stop it and start it again after changing the configuration.

```sh
npm run dev
```

## Verify the setup

Open the URL printed in your terminal. The initial list should contain seven orders. Select **Pending** (در انتظار) to see orders 101, 102, and 104. To check the server response, open `/api/orders?status=pending` on the same host and port.

- If the filters are missing, run `git branch --show-current` to check the active branch.
- If only one order is pending, check the path and value in `apps/web/.env.local`. If you already processed orders, reset the data.
- If the list differs from the API response, check the active filter. Record what you see in the dashboard and the response before reloading the page.

## Reset the sample data

The server keeps changes in memory. To repeat a scenario, send a `DELETE` request to the local API, then reload the page. Replace port 3000 with the port shown in the terminal if needed.

```sh
curl -X DELETE http://localhost:3000/api/orders
```

In PowerShell, use `Invoke-RestMethod -Method Delete -Uri http://localhost:3000/api/orders`.

Next, read the [ticket](../TICKET.md).
