import { useEffect, useState } from 'react'
import { FaMoneyBill } from 'react-icons/fa'

const Modal = ({ isModalOpen, handleModal, addTransaction, edit, updateTransaction }) => {

    const [text, setText] = useState("")
    const [amount, setAmount] = useState("")

    const handleSubmit = (e) => {
        e.preventDefault()
        !edit.isEdit ?
            addTransaction({
                id: crypto.randomUUID(),
                text,
                amount: parseInt(amount)
            }) :
            updateTransaction({
                id: edit.transaction.id,
                text,
                amount: +amount
            })

        handleModal()
        setText("")
        setAmount("")

    }


    useEffect(() => {
        setAmount(edit.transaction.amount)
        setText(edit.transaction.text)
    }, [edit])


    return (
        <>
            <div className={isModalOpen ? 'absolute flex p-6 items-center justify-center mt-12 my-6 w-full top-0 z-30 min-h-screen duration-200' : 'hidden'}>
                <div className="bg-white p-4 rounded-md border border-gray-200 shadow-2xl">
                    <form onSubmit={(e) => handleSubmit(e)}>
                        <input value={text} onChange={(e) => setText(e.target.value)} type="text" className='w-full border border-gray-400 my-2 p-2 rounded-lg' placeholder='Enter Transaction Details' />
                        <input value={amount} onChange={(e) => setAmount(e.target.value)} type="number" className='w-full border border-gray-400 my-2 p-2 rounded-lg' placeholder='Enter Amount' />
                        <button className='bg-emerald-500 py-2 w-full rounded-lg text-white font-bold hover:bg-emerald-600 cursor-pointer'>Save Transaction</button>
                    </form>
                    <button onClick={handleModal} className='mt-4 bg-red-500 py-2 w-full rounded-lg text-white font-bold hover:bg-red-600 cursor-pointer'>Cancel</button>
                </div>
            </div>
        </>
    )
}

export default Modal
