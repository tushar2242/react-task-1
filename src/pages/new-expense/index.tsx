import React, { useState } from 'react';
import TextField from '@mui/material/TextField';
import { Button, Grid } from '@mui/material';
import { v4 as uuidv4 } from 'uuid';
import useExpenseStore from '@/feature/expense/expense.service';
import { useRouter } from 'next/router';
import dayjs from 'dayjs';


const index = () => {

    const initailValue = {
        id: uuidv4(),
        name: '',
        amount: 0,
        date: null
    } as any

    const [form, setForm] = useState(initailValue);



    function handleUpdate(e: any) {
        const { name, value } = e.target;
        setForm({
            ...form,
            [name]: value
        })
    }


    const store = useExpenseStore()

    const handleSubmit = (e: any) => {
        e.preventDefault();

        // console.log(form)
        store.add(form)
        setForm(initailValue)
    }

    const router = useRouter()

    return (
        <>
            <Button variant='contained' type='button' onClick={() => { router.push('/') }}>Back </Button>
            <div className="expense-outer">



                <form onSubmit={handleSubmit}>
                    <TextField value={form?.name} id="outlined-basic" label="Expense Name" variant="outlined" name="name" onChange={(e: any) => handleUpdate(e)} />
                    <TextField value={form?.amount} id="outlined-basic" label="Expense Amount" variant="outlined" type='number' name='amount' onChange={(e: any) => handleUpdate(e)} />

                    <TextField value={dayjs(form?.date).format("YYYY-MM-DD")} id="outlined-basic" label="" variant="outlined" type='date' name='date' onChange={(e: any) => handleUpdate(e)} />


                    {/* <DateCalendar onChange={(newValue) => setForm({
                    ...form,
                    date: newValue
                })} /> */}
                    <Button variant='contained' type='submit'>Submit </Button>
                </form>
            </div>
        </>
    )
}

export default index