import { createContext, useState } from "react";

export const AppContext = createContext({
  expenses: [],
  addExpense: () => {},
  deleteExpense: () => {},
});

export const AppContextProvider = ({ children }) => {
  const [expenses, setExpenses] = useState([]);

  const addExpense = (expense) => {
    setExpenses((prev) => [expense, ...prev]);
  };

  const deleteExpense = (id) => {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  };

  return (
    <AppContext.Provider value={{ expenses, addExpense, deleteExpense }}>
      {children}
    </AppContext.Provider>
  );
};
