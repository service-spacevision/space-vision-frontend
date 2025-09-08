import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { apiGetSupportHubArticles, apiDeleteSupportHubArticles } from '@/services/HelpCenterService'

// Query Keys
export const helpCenterKeys = {
    all: ['help-center'] as const,
    articles: () => [...helpCenterKeys.all, 'articles'] as const,
    articleList: (params: Record<string, unknown>) => [...helpCenterKeys.articles(), params] as const,
}

// Get Support Hub Articles Query
export const useSupportHubArticles = <T = unknown>(params: Record<string, unknown> = {}) => {
    return useQuery({
        queryKey: helpCenterKeys.articleList(params),
        queryFn: () => apiGetSupportHubArticles<T, Record<string, unknown>>(params),
        staleTime: 1000 * 60 * 10, // 10 minutes (articles don't change frequently)
    })
}

// Delete Support Hub Article Mutation
export const useDeleteSupportHubArticle = <T = unknown>() => {
    const queryClient = useQueryClient()
    
    return useMutation({
        mutationFn: (data: Record<string, unknown>) => apiDeleteSupportHubArticles<T, Record<string, unknown>>(data),
        onSuccess: () => {
            // Invalidate and refetch articles list
            queryClient.invalidateQueries({ queryKey: helpCenterKeys.articles() })
        },
        onError: (error) => {
            console.error('Delete article failed:', error)
        },
    })
}