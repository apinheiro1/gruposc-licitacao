// hooks/useCreateChecklist.ts
import { useMutation, useQueryClient, type UseMutationResult } from '@tanstack/react-query'
import ChecklistService from '../services/ChecklistService'

// <-- explicita o tipo de retorno
export function useCreateChecklist(): UseMutationResult<any, Error, any, unknown> {
  const queryClient = useQueryClient()

  return useMutation<any, Error, any>({
    mutationFn: data => ChecklistService.create(data),
    // onSuccess: () => {
    //   queryClient.invalidateQueries({ queryKey: ['listTimeline'] })
    // },
  })
}
