import { useState } from "react"
import { useCreateProductMutation } from "../queries/queries"
import { CustomButton } from "../ui/button"



export const CreateProduct = () => {
    const [ title, setTitle ] = useState('')
    const [ description, setDescription ] = useState('')
    const [ price, setPrice ] = useState('')

    const { mutate, isPending } = useCreateProductMutation()

    const onCreate = () => {
        mutate ({
            title,
            description,
            price
        })
    }
    return (
        <div className="products">
            <input type="text" value={title} onChange={e => setTitle(e.target.value)} />
            <input type="text" value={description} onChange={e => setDescription(e.target.value)} />
            <input type="number" value={price} onChange={e => setPrice(e.target.value)} />
            <CustomButton variant={'primary'} onClick={onCreate} disabled={isPending}>
                Create
            </CustomButton>
        </div>
    )
}