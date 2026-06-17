import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import axios from "axios"
import { toast } from "sonner"


const BAS_URL = 'https://fa0b691c1e2cdb46.mokky.dev'

export const useProductQuery = () => {
  return useQuery({
    queryKey: ['products'],
    queryFn: async () => {
      const {data} = await axios.get(`${BAS_URL}/products`)
      return data
    }
  })
}

export const useCreateProductMutation = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: async (payload) => {
            await axios.post(`${BAS_URL}/products`, payload)
        }, 

        onSuccess: () => {
           toast.success('Product successfully created ')
           queryClient.invalidateQueries({queryKey: ['products']})
        },
        onError: () => {
            toast.error('Failed request')
        }
    })
}

export const useDeleteProductMutation = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: async (id) => {
            await axios.delete(`${BAS_URL}/products/${id}`)
        },
        onSuccess: () => {
            toast.success('Product successfully deleted')
            queryClient.invalidateQueries({queryKey: ['products']})
        },
        onError: () => {
            toast.error('Failed delete')
        }
    
    })
}