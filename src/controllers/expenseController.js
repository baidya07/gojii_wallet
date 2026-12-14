import Expense from "../models/expense.js";

// creating new expenses
// route POST /api/expenses
export async function createExpense(req, res){
    const {amount, title, category, date, isEssential, notes} = req.body;

    const expense = await Expense.create({
        amount,
        title,
        category,
        date,
        isEssential,
        notes
    });

    res.status(201).json(expense);
}

// GET all expenses (with optional ?category=, ?isEssential=, ?date=YYYY-MM-DD filters)
//  route GET /api/expenses
export async function getAllExpenses(req, res){
    const filter = {};
        if(req.query.category){
            filter.category = req.query.category.toLowerCase().trim();
        }

        if(req.query.isEssential !== undefined){
            filter.isEssential = req.query.isEssential === 'true';
        }

        if(req.query.date){
            const startOfDay = new Date(`${req.query.date}T00:00:00.000Z`);
            const endOfDay = new Date(`${req.query.date}T23:59:59.999Z`);

            if(!Number.isNaN(startOfDay.getTime())){
                filter.date = {$gte: startOfDay, $lte: endOfDay}
            }
        }

        const expenses = await Expense.find(filter).sort({ date: -1, createdAt: -1});
        res.status(200).json(expenses);
}

// Get a single expense by ID
// @route GET /api/expenses/:id
export async function getExpensebyID(req, res){
    const expense = await Expense.findById(req.params.id);

    if(!expense){
        return res.status(404).json({ error: 'Expense not found'});
    }

    res.status(200).json(expense);
}

// update an existing expense by ID
// @route PUT /api/expenses/:id
export async function updateExpense(req, res){
    const {amount, title, category, date, isEssential, notes} = req.body;

    const expense = await Expense.findByIdAndUpdate(
        req.params.id,
        {amount, title, category, date, isEssential, notes},
        {
            new: true,
            runValidators: true
        }
    );

    if(!expense){
        return res.status(404).json({ error: 'Expense not found'});
    }

    res.status(200).json(expense);
}

// Delete an expense by ID
// @route DELETE /api/expenses/:id
export async function deleteExpense(req, res){
    const expense = await Expense.findByIdAndDelete(req.params.id);

    if(!expense){
        return res.status(404).json({error: 'Expense not found'});
    }

    res.status(200).json({
        message: 'Expense deleted Successfully',
        id: expense._id
    });
}
