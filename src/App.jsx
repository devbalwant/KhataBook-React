import Navbar from "./components/Navbar";
import DashBoard from "./components/DashBoard";
import ListGroup from "./components/ListGroup";
import Modal from "./components/Modal";
import { useState } from "react";
import { BiPlus } from "react-icons/bi";

const App = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleModal = () => {
    setIsModalOpen(isModalOpen ? false : true);
  };

  const [transactions, setTransactoins] = useState([]);
  const [edit, setEdit] = useState({
    transaction: {},
    isEdit: false
  })

  const addTransaction = (transaction) => { 
    setTransactoins([transaction, ...transactions]);
    handleModal();
  };

  const removeTransaction = (id) => {
    setTransactoins(transactions.filter(transaction => transaction.id !== id))
}
const editTransaction = (transaction) => {
  setEdit({
    transaction: transaction, isEdit: true
  })
  handleModal()
}
const updatetransaction = (updatedTransaction) => {
  setTransactoins(transactions.map(transaction => transaction.id == updatedTransaction.id ? updatedTransaction : transaction ))
  setEdit({transaction: {}, isEdit: false })
}
  return (
    <>
      <Navbar />
      <div
        className={
          isModalOpen ? "min-h-screen p-12 blur-sm" : "min-h-screen p-12"
        }
      >
        <div className="w-full">
          <DashBoard transactions={transactions} removeTransaction={removeTransaction}/>
          <ListGroup transactions={transactions} removeTransaction={removeTransaction} editTransaction={editTransaction} />
        </div>
      </div>

      <Modal
        handleModal={handleModal}
        isModalOpen={isModalOpen}
        addTransaction={addTransaction}
        // editTransaction={edit}
        edit={edit}
        updatetransaction={updatetransaction}
      />
      <button
        onClick={handleModal}
        className="fixed right-5 bottom-5 cursor-pointer buttom-5 bg-green-500 h-12 w-12 rounded-full flex items-center justify-center text-white"
      >
        <BiPlus />
      </button>
    </>
  );
};

export default App;
