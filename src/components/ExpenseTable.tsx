
"use client";

import useExpenseStore from "@/feature/expense/expense.service";
import Paper from "@mui/material/Paper";
import {
    Box,
    Button,
    IconButton,
    Tooltip,

} from '@mui/material';

import { useMemo } from 'react';
import {
    MaterialReactTable,
    MRT_Row,
    MRT_TableOptions,
    useMaterialReactTable,
    type MRT_ColumnDef,
} from 'material-react-table';
import { Expense } from "../feature/expense/expense.service";
import { useRouter } from "next/router";
import EditIcon from '@mui/icons-material/Edit';
import dayjs from 'dayjs'
import DeleteIcon from '@mui/icons-material/Delete';


function ExpenseTable() {

    const rows = [
        { id: 1, lastName: 'Snow', firstName: 'Jon', age: 35 },
        { id: 2, lastName: 'Lannister', firstName: 'Cersei', age: 42 },
        { id: 3, lastName: 'Lannister', firstName: 'Jaime', age: 45 },
        { id: 4, lastName: 'Stark', firstName: 'Arya', age: 16 },
        { id: 5, lastName: 'Targaryen', firstName: 'Daenerys', age: null },
        { id: 6, lastName: 'Melisandre', firstName: null, age: 150 },
        { id: 7, lastName: 'Clifford', firstName: 'Ferrara', age: 44 },
        { id: 8, lastName: 'Frances', firstName: 'Rossini', age: 36 },
        { id: 9, lastName: 'Roxie', firstName: 'Harvey', age: 65 },
    ];


    // const store = useExpenseStore();


    // const columns: GridColDef[] = [
    //     { field: 'id', headerName: 'Id', width: 200 },
    //     { field: 'name', headerName: 'Name', width: 200 },
    //     { field: 'amount', headerName: 'Amount', width: 300 },
    //     { field: 'date', headerName: 'Date', width: 300 },
    // ];

    return (
        <>

            <UpgradeableTable />
        </>
    )
}



export default ExpenseTable;







const UpgradeableTable = () => {





    const [edit, setEdit] = React.useState(false);
    const [isDelete, setIsDelete] = React.useState(false);

    const handleClickOpen = () => {
        setEdit(true);
    };

    const handleClose = () => {
        setEdit(false);
    };

    const handleDeleteClose = () => {
        setIsDelete(false)
    }

    const handleSaveUser: MRT_TableOptions<Expense>['onEditingRowSave'] = async ({
        values,
        table,
    }) => {

    };




    const columns = useMemo<MRT_ColumnDef<Expense>[]>(
        () => [

            {
                accessorKey: 'id',
                header: 'Id',
                size: 150,
            },
            {
                accessorKey: 'name',
                header: 'Name',
                size: 150,
            },
            {
                accessorKey: 'amount',
                header: 'Amount',
                size: 150,
            },
            {
                accessorKey: 'date',
                header: 'Date',
                size: 150,
            },

        ],
        [],
    );

    const store = useExpenseStore();

    const [editData, setEditData] = React.useState();
    const [deleteId, setDeleteId] = React.useState();
    const router = useRouter()



    const handleEditData = (row: any) => {
        // console.log(row?.original)
        setEditData(row?.original)
        setEdit(true)
    }
    const handleDelete = (row: any) => {
        // console.log(row?.original)
        setDeleteId(row?.original?.id)
        setIsDelete(true)
    }




    const table = useMaterialReactTable({
        columns,
        data: store.exp.list || [],
        enableSorting: true,
        initialState: { showColumnFilters: true },
        enableEditing: true,
        renderRowActions: ({ row, table }) => (
            <Box sx={{ display: 'flex', gap: '1rem' }}>
                <Tooltip title="Edit">
                    <IconButton onClick={() => handleEditData(row)}>
                        <EditIcon />
                    </IconButton>
                </Tooltip>
                <Tooltip title="Delete">
                    <IconButton color="error" onClick={() => handleDelete(row)}>
                        <DeleteIcon />
                    </IconButton>
                </Tooltip>
            </Box >
        ),
        renderTopToolbar: ({ table }) => {

            return (
                <Box>

                    <Button variant="outlined" onClick={() => router.push('/new-expense')}>Add Expense</Button>
                </Box>
            );
        },
    });

    return (

        <>
            <AlertDialog
                open={edit}
                handleClickOpen={handleClickOpen}
                handleClose={handleClose}
                data={editData}
            />
            <DeleteDialog
                open={isDelete}
                handleClickOpen={handleClickOpen}
                handleClose={handleDeleteClose}
                data={deleteId}
            />
            <MaterialReactTable table={table} />;

        </>
    )

};















import * as React from 'react';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import TextField from '@mui/material/TextField';

export function AlertDialog({ open, handleClickOpen, handleClose, data }: any) {


    const [form, setForm] = React.useState(() => data);

    // console.log(data)

    function handleUpdate(e: any) {
        const { name, value } = e.target;
        setForm({
            ...form,
            [name]: value
        })
    }

    React.useEffect(() => {
        setForm(data)
    }, [data])


    const store = useExpenseStore()

    console.log(dayjs(form?.date).format("YYYY-MM-DD"))
    const handleSubmit = (e: any) => {
        e.preventDefault();

        // console.log(form)
        store.update(form)
        handleClose()
    }
    return (
        <React.Fragment>

            <Dialog
                open={open}
                onClose={handleClose}
                aria-labelledby="alert-dialog-title"
                aria-describedby="alert-dialog-description"
            >
                <DialogTitle id="alert-dialog-title">
                    Edit Expense
                </DialogTitle>
                <DialogContent sx={{ minWidth: '450px', width: '100%', height: '400px' }}>
                    <>
                        <div className="expense-outer1">



                            <form >

                                <TextField value={form?.name} id="outlined-basic" label="Expense Name" variant="outlined" name="name" onChange={(e: any) => handleUpdate(e)} />
                                <TextField value={form?.amount} id="outlined-basic" label="Expense Amount" variant="outlined" type='number' name='amount' onChange={(e: any) => handleUpdate(e)} />

                                <TextField value={dayjs(form?.date).format("YYYY-MM-DD")} id="outlined-basic" label="" variant="outlined" type='date' name='date' onChange={(e: any) => handleUpdate(e)} />


                                {/* <DateCalendar onChange={(newValue) => setForm({
                                        ...form,
                                        date: newValue
                                    })} /> */}
                            </form>
                        </div>
                    </>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleClose}>Cancel</Button>
                    <Button onClick={handleSubmit} autoFocus>
                        Update
                    </Button>
                </DialogActions>
            </Dialog>
        </React.Fragment>
    );
}

function DeleteDialog({ open, handleClickOpen, handleClose, data }: any) {

    const store = useExpenseStore()

    // console.log(data)
    const handleDelete = () => {
        store.delete(data)
        handleClose()
    }

    return (
        <React.Fragment>

            <Dialog
                open={open}
                onClose={handleClose}
                aria-labelledby="alert-dialog-title"
                aria-describedby="alert-dialog-description"
            >
                <DialogTitle id="alert-dialog-title">
                    Edit Expense
                </DialogTitle>
                <DialogContent sx={{ minWidth: '450px', width: '100%', height: '400px' }}>
                    Are You Sure To Delete?
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleClose}>Cancel</Button>
                    <Button onClick={handleDelete} color="error" autoFocus>
                        Delete
                    </Button>
                </DialogActions>
            </Dialog>
        </React.Fragment>
    );
}
