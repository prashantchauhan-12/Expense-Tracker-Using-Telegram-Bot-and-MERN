const express = require('express');
const mongoose = require('mongoose');
const { Telegraf } = require('telegraf');
const cors = require('cors');
require('dotenv').config();

// Configure DNS to use Google DNS servers for mongoDB Atlas
const dns = require("dns");
dns.setDefaultResultOrder('ipv4first');
dns.setServers(['8.8.8.8', '8.8.4.4']);

const app = express();
app.use(cors());
app.use(express.json());

const MONGO_URI = process.env.MONGO_URI;

// 1. Connect Database
mongoose
    .connect(MONGO_URI)
    .then(() => console.log("Database Connected..."))
    .catch((err) => console.log(err));

// 2. Create Schema
const expenseSchema = new mongoose.Schema({
    amount: Number,
    category: String,
    date: Date,
});

// 3. Create Model
const Expense = mongoose.model("Expense", expenseSchema);


// Bot Logic (Moved here to access Expense model)
const BOT_TOKEN = process.env.BOT_TOKEN;
const bot = new Telegraf(BOT_TOKEN);

bot.command('start', (ctx) => {
    ctx.reply("Welcome to Expense Tracker Bot! \n\nAdd an expense:\n<amount> <category> [date]\n\nExamples:\n100 Food (uses today)\n100 Food 2026-10-27");
});

bot.on('message', async (ctx) => {
    if (!ctx.message.text) return;

    const text = ctx.message.text;
    const parts = text.split(" ");

    if (parts.length === 2 || parts.length === 3) {
        const amount = parseFloat(parts[0]);
        const category = parts[1];
        const date = parts[2] ? parts[2] : new Date();

        if (!isNaN(amount) && category) {
            try {
                const expense = new Expense({ amount, category, date });
                await expense.save();
                ctx.reply("Expense added successfully!");
            } catch (err) {
                console.error(err);
                ctx.reply("Error saving expense.");
            }
        }
        else {
            ctx.reply("Invalid format. Use: amount category [date]");
        }
    }
});

bot.launch().then(() => {
    console.log('Bot started');
}).catch((err) => {
    console.error('Bot launch error:', err);
});

// Enable graceful stop
process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));


// 4. Create Routes
app.get('/expenses', async (req, res) => {
    try {
        const expense = await Expense.find().sort({ _id: -1 });
        res.json(expense);
    }
    catch (err) {
        res.status(500).json({ message: err.message });
    }
})

app.post('/expenses', async (req, res) => {
    try {
        const { amount, category, date } = req.body;
        const expense = new Expense({ amount, category, date });
        await expense.save();
        res.status(201).json(expense);
    }
    catch (err) {
        res.status(500).json({ message: err.message });
    }
})

app.delete('/expenses/:id', async (req, res) => {
    try {
        const { id } = req.params;
        await Expense.findByIdAndDelete(id);
        res.status(200).json({ message: "Expense deleted successfully" });
    }
    catch (err) {
        res.status(500).json({ message: err.message });
    }
})


app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`);
});