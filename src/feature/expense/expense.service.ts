import { create } from "zustand";
import { combine } from "zustand/middleware";




export interface Expense {
    id: string;
    name: string;
    amount: number;
    date: string;
}








const useExpenseStore = create(
    combine(
        {
            exp: {
                list: [{
                    id: "23424234234",
                    name: 'testing',
                    amount: 234324,
                    date: '11-1-2323'
                }] as Expense[],
            }
        },
        (set) => ({
            add: (exp: any) => {
                const list = useExpenseStore.getState().exp.list;
                // console.log(list)
                list.push(exp);
                // console.log(list)
                set({
                    exp: {
                        list: list
                    }
                })
            },
            update: (obj: any) => {
                const list = useExpenseStore.getState().exp.list;
                const newList = list.map((e) => {
                    if (e.id == obj.id) {
                        return {
                            ...obj
                        }
                    }
                    return { ...e }
                })
                set({
                    exp: {
                        list: newList
                    }
                })
            },

            delete: (id: string) => {
                const list = useExpenseStore.getState().exp.list;
                // console.
                const newList = list.filter((e) => e.id != id)
                console.log(newList);
                set({
                    exp: {
                        list: newList
                    }
                })
            }


        })
    )
)


export default useExpenseStore;