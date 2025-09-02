import Image from "next/image";
import { Geist, Geist_Mono } from "next/font/google";
import ExpenseTable from "../components/ExpenseTable";


export default function Home() {
  return (
    <>
      <ExpenseTable />
    </>
  );
}
