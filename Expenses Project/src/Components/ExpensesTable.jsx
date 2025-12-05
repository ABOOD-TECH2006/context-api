import ExpensesRowBody from "./ExpensesRowBody";
import { useContext } from "react";
import { AppContext } from "../context/app-context";


let ExpensesTable = () => {
  let { expenses, deleteExpense } = useContext(AppContext);

  return (
    <>
      <section className="bottom-section">
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Date</th>
              <th>Value</th>
              <th>Description</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {expenses.map((element) => (
              <ExpensesRowBody
                key={element.id}
                expense={element}
                OnDeleteExpense={deleteExpense}
              />
            ))}
          </tbody>
        </table>
      </section>
    </>
  );
};

export default ExpensesTable;
