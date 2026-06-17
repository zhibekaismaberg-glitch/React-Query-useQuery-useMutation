import { useDeleteProductMutation, useProductQuery } from "../queries/queries";

export function Products () {
    const { data, isLoading, isError } = useProductQuery()
    const { mutate } = useDeleteProductMutation()

    if (isLoading) {
        return <div> Loading... </div>
    }
    if (isError) {
        return <div> Failed to load products </div>
    }

    return (
        <ul>
            {data?.map(item => (
            <li key={item.id}>
            <p>{item.title}</p>
            <p>{item.description}</p>
            <p>{item.price}</p>
            <button onClick={() => mutate(item.id)}>Delete</button>
            </li>
            ))}
        </ul>
    )
}