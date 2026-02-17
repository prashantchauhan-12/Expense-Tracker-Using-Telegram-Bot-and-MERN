# Expense Tracker with Telegram Bot

A full-stack Expense Tracker application that allows users to manage their daily expenses via a modern web interface or a Telegram bot.

![Expense Trackerr](image-2.png)
![Telegram](image-1.png)

## Features

-   **Modern UI**: Clean, responsive design with a professional dark theme (Slate & Emerald).
-   **Dashboard**: View total expenses and a list of recent transactions.
-   **Add Expenses**: Easy-to-use form to add new expenses.
-   **Telegram Bot Integration**: Add expenses directly from Telegram!
-   **Real-time Updates**: Expenses added via the bot appear instantly on the dashboard (upon refresh).
-   **Expense History**: Scrollable list of recent expenses.

## Tech Stack

-   **Frontend**: React, Vite, CSS (Modules/Variables)
-   **Backend**: Node.js, Express.js
-   **Database**: MongoDB (Atlas)
-   **Bot**: Telegraf (Telegram Bot API)

## Getting Started

### Prerequisites

-   Node.js installed
-   MongoDB Atlas account (or local MongoDB)
-   Telegram Bot Token (from @BotFather)

### Installation

1.  **Clone the repository**
    ```bash
    git clone <your-repo-url>
    cd <your-repo-name>
    ```

2.  **Setup Backend**
    ```bash
    cd backend
    npm install
    ```
    -   Create a `.env` file in the `backend` folder:
        ```env
        MONGO_URI=your_mongodb_connection_string
        BOT_TOKEN=your_telegram_bot_token
        PORT=5000
        ```
    -   Start the server:
        ```bash
        npm run dev
        ```

3.  **Setup Frontend**
    ```bash
    cd ../frontend
    npm install
    ```
    -   Start the React app:
        ```bash
        npm run dev
        ```

## Usage

### Web Interface
-   Open `http://localhost:5173` in your browser.
-   Use the **Add New Expense** form to record an expense.
-   View your **Total Expenses** and **Recent Expenses** list.

### Telegram Bot
-   Start a chat with your bot.
-   Send `/start` to see instructions.
-   **Add an expense**:
    -   Format: `<amount> <category> [date]`
    -   Example (Today): `100 Food`
    -   Example (Specific Date): `500 Fuel 2026-10-27`

## Contributing

Pull requests are welcome. For major changes, please open an issue first to discuss what you would like to change.

## License

[MIT](https://choosealicense.com/licenses/mit/)
