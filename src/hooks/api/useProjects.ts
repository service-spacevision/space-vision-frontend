import { useQuery } from '@tanstack/react-query'
import { apiGetScrumBoards, apiGetProjectMembers, apiGetProject } from '@/services/ProjectService'

// Query Keys
export const projectKeys = {
    all: ['projects'] as const,
    scrumBoards: () => [...projectKeys.all, 'scrum-boards'] as const,
    members: () => [...projectKeys.all, 'members'] as const,
    details: () => [...projectKeys.all, 'details'] as const,
    detail: (id: string, params: Record<string, unknown>) => [...projectKeys.details(), id, params] as const,
}

// Get Scrum Boards Query
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const useScrumBoards = <T = any>() => {
    return useQuery({
        queryKey: projectKeys.scrumBoards(),
        queryFn: () => apiGetScrumBoards<T>(),
        staleTime: 1000 * 60 * 5, // 5 minutes
    })
}

// Get Project Members Query
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const useProjectMembers = <T = any>() => {
    return useQuery({
        queryKey: projectKeys.members(),
        queryFn: () => apiGetProjectMembers<T>(),
        staleTime: 1000 * 60 * 10, // 10 minutes (members don't change often)
    })
}

// Get Project Details Query
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const useProject = <T = any>(id: string, params: Record<string, unknown> = {}) => {
    return useQuery({
        queryKey: projectKeys.detail(id, params),
        queryFn: () => apiGetProject<T, { id: string } & Record<string, unknown>>({ id, ...params }),
        enabled: !!id, // Only run query if id is provided
        staleTime: 1000 * 60 * 3, // 3 minutes
    })
}