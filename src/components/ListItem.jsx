import React from "react";
import { FaEdit, FaRegTrashAlt } from "react-icons/fa";

const ListItem = ({transaction, removeTransaction, edittransaction}) => {
  return (
    <li className=" relative border border-gray-400 rounded-lg p-4 my-2">
      <p className="text-gray-400 text-s">ID : {transaction.id}</p>
      <h2 className="text-2xl font-semibold my-2">{transaction.text}</h2>
      <h1 className="text-4xl font-bold">{transaction.amount}</h1>

      <span className="absolute top-4 right-4">
        <button onClick={() => edittransaction(transaction)} className="bg-yellow-400 mx-1 p-1 rounded-md text-white cursor-pointer hover:bg-yellow-600">
          <FaEdit />
        </button>
        <button onClick={()=>removeTransaction(transaction.id)} className="bg-red-500 mx-1 p-1 rounded-md text-white cursor-pointer hover:bg-red-700">
          <FaRegTrashAlt />
        </button>
      </span>
    </li>
  );
};

export default ListItem;
