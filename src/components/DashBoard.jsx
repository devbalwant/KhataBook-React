import React from "react";

const DashBoard = ({ transactions }) => {
  let Income = transactions
    .filter((transactions) => transactions.amount > 0)
    .reduce((a, c) => a + c.amount, 0);
  let expense = transactions
    .filter((transactions) => transactions.amount < 0)
    .reduce((a, c) => a + c.amount, 0);
  let balance = transactions.reduce((a, c) => a + c.amount, 0);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
      <div className="bg-[#fdbd30] p-4 rounded-lg">
        <h2 className="text-xl font-bold text-white">Total Income</h2>
        <h1 className="text-3xl font-extrabold text-white my-2 ">{Income}</h1>
      </div>
      <div className="bg-[#a20a3a] p-4 rounded-lg">
        <h2 className="text-xl font-bold text-white">Total Expense</h2>
        <h1 className="text-3xl font-extrabold text-white my-3 ">{expense}</h1>
      </div>
      <div className="bg-[#fdbd30] p-4 rounded-lg">
        <h2 className="text-xl font-bold text-white">Total Balance</h2>
        <h1 className="text-3xl font-extrabold text-white my-3 ">{balance}</h1>
      </div>
    </div>
  );
};

export default DashBoard;
