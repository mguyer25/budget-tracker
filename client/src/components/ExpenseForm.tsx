export default function ExpenseForm() {
    return (
        <main className="mx-auto max-w-md p-4">
        <h1 className="mb-4 text-2x1 font-bold">Expense Form</h1>
            <form className="flex flex-col gap-3">
                <input className="rounded border p-2" placeholder="Category" required/>
                <div className="relative">
                    <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
                        $
                    </span>
                    <input 
                        className="w-full rounded border p-2 pl-7"
                        type="number"
                        min="0"
                        step="0.01"
                        placeholder="Total"
                        aria-label="Total in dollars"
                        required
                    />
                </div>
                <input className="rounded border p-2" type="date" placeholder="Date" required/>
                <button className="rounded bg-blue-600 p-2 text-white">Add Expense</button>
            </form>
        </main>
    )
}