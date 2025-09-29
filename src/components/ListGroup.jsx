import React from "react";
import ListItem from "./ListItem";

const ListGroup = ({ transactions,removeTransaction, editTransaction}) => {
  return (
    <ul className="mt-8">
      {transactions.map((transaction) => (
        <ListItem key={transaction.id} transaction={transaction} removeTransaction={removeTransaction} editTransaction={editTransaction}/>
      ))}
    </ul>
  );
};

export default ListGroup;
