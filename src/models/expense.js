import mongoose from 'mongoose';

const expenseSchema = new mongoose.Schema(
    {
        amount: {
            type: Number,
            required: [true, 'Amount is required'],
            min:[0.01, 'Amount must be atleast $0.01']
        },
        title:{
            type: String,
            required: [true, 'Title is required'],
            trim: true,
            maxLength: [80, 'Title cannot exceed 80 characters']
        },
        category: {
            type: String,
            required: [true, 'Category is required'],
            enum: {
                values: ['food', 'transport', 'bills', 'shopping', 'entertainment', 'other'],
                message: '{VALUE} is not a supported category'
            },
            lowercase: true,
            trim: true,
            default: 'other'
        },
        date: {
            type: Date,
            required: [true, 'Date is required'],
            default: Date.now
        },
        isEssential:{
            type: Boolean,
            default: true
        },
        notes: {
            type: String,
            trim: true,
            maxLength: [250, 'Notes cannot exceed 250 characters'],
            default: ''
        }
    },
    {
        timestamps: true
    }
);

const Expense = mongoose.model('Expense', expenseSchema);

export default Expense;