import { Router } from 'express';
import {
    createExpense,
    getAllExpenses,
    getExpensebyID,
    updateExpense,
    deleteExpense
} from '../controllers/expenseController.js';
import { validateObjectId } from '../middleware/validateObjectID.js';

const router = Router();

router.route('/')
    .post(createExpense)
    .get(getAllExpenses);

router.route('/:id')
    .get(getExpensebyID)
    .put(updateExpense)
    .delete(deleteExpense)
    .all(validateObjectId);

export default router;