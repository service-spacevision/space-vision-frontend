'use client'

import SyntaxHighlighter from '@/components/shared/SyntaxHighlighter'
import CodeToggleTabs from '@/components/docs/DemoCard/CodeToggleTabs'

const Page = () => {
    return (
        <>
            <p>
                TanStack Query (formerly React Query) is now integrated into this project alongside Axios. 
                It provides powerful data fetching, caching, synchronization, and server state management 
                capabilities that significantly improve your app&apos;s performance and user experience.
            </p>
            
            <div className="mt-10" id="benefits">
                <h5>Benefits of TanStack Query</h5>
                <ul>
                    <li><strong>Automatic Caching:</strong> Reduces unnecessary API calls</li>
                    <li><strong>Background Updates:</strong> Keeps data fresh automatically</li>
                    <li><strong>Optimistic Updates:</strong> Instant UI feedback</li>
                    <li><strong>Error Handling:</strong> Built-in retry logic and error states</li>
                    <li><strong>Loading States:</strong> Automatic loading indicators</li>
                    <li><strong>Pagination & Infinite Queries:</strong> Built-in support</li>
                    <li><strong>DevTools:</strong> Excellent debugging experience</li>
                </ul>
            </div>

            <div className="mt-10" id="setup">
                <h5>Setup</h5>
                <p>
                    TanStack Query is already configured in your project. The QueryProvider wraps your app 
                    in the root layout, and query hooks are available in <code>src/hooks/api/</code>.
                </p>
            </div>

            <div className="mt-10" id="queries">
                <h5>Using Queries (GET requests)</h5>
                <p>
                    Queries are used for fetching data. They automatically handle loading states, 
                    caching, and background refetching.
                </p>
                
                <CodeToggleTabs
                    languages={['tsx', 'tsx']}
                    tsMarkdown={`\`\`\`tsx
import { useCustomers } from '@/hooks/api'

const CustomerList = () => {
    // Automatically handles loading, error, and success states
    const { 
        data: response, 
        isLoading, 
        error, 
        refetch 
    } = useCustomers<{ list: Customer[]; total: number }>({
        pageIndex: 1,
        pageSize: 10
    })

    if (isLoading) return <div>Loading...</div>
    if (error) return <div>Error: {error.message}</div>

    const customers = response?.list || []

    return (
        <div>
            <button onClick={() => refetch()}>Refresh</button>
            {customers.map(customer => (
                <div key={customer.id}>{customer.name}</div>
            ))}
        </div>
    )
}\`\`\``}
                    jsMarkdown={`\`\`\`jsx
import { useCustomers } from '@/hooks/api'

const CustomerList = () => {
    // Automatically handles loading, error, and success states
    const { 
        data: response, 
        isLoading, 
        error, 
        refetch 
    } = useCustomers({
        pageIndex: 1,
        pageSize: 10
    })

    if (isLoading) return <div>Loading...</div>
    if (error) return <div>Error: {error.message}</div>

    const customers = response?.list || []

    return (
        <div>
            <button onClick={() => refetch()}>Refresh</button>
            {customers.map(customer => (
                <div key={customer.id}>{customer.name}</div>
            ))}
        </div>
    )
}\`\`\``}
                />
            </div>

            <div className="mt-10" id="mutations">
                <h5>Using Mutations (POST, PUT, DELETE requests)</h5>
                <p>
                    Mutations are used for creating, updating, or deleting data. They provide 
                    callbacks for success and error handling.
                </p>
                
                <CodeToggleTabs
                    languages={['tsx', 'tsx']}
                    tsMarkdown={`\`\`\`tsx
import { useSignUp } from '@/hooks/api'
import { useState } from 'react'

const SignUpForm = () => {
    const [formData, setFormData] = useState({ email: '', password: '' })
    
    const signUpMutation = useSignUp()

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        
        signUpMutation.mutate(formData, {
            onSuccess: (data) => {
                console.log('Sign up successful:', data)
                // Redirect or show success message
            },
            onError: (error) => {
                console.error('Sign up failed:', error)
                // Show error message
            }
        })
    }

    return (
        <form onSubmit={handleSubmit}>
            <input 
                type="email" 
                value={formData.email}
                onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
            />
            <input 
                type="password" 
                value={formData.password}
                onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
            />
            <button 
                type="submit" 
                disabled={signUpMutation.isPending}
            >
                {signUpMutation.isPending ? 'Signing up...' : 'Sign Up'}
            </button>
        </form>
    )
}\`\`\``}
                    jsMarkdown={`\`\`\`jsx
import { useSignUp } from '@/hooks/api'
import { useState } from 'react'

const SignUpForm = () => {
    const [formData, setFormData] = useState({ email: '', password: '' })
    
    const signUpMutation = useSignUp()

    const handleSubmit = (e) => {
        e.preventDefault()
        
        signUpMutation.mutate(formData, {
            onSuccess: (data) => {
                console.log('Sign up successful:', data)
                // Redirect or show success message
            },
            onError: (error) => {
                console.error('Sign up failed:', error)
                // Show error message
            }
        })
    }

    return (
        <form onSubmit={handleSubmit}>
            <input 
                type="email" 
                value={formData.email}
                onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
            />
            <input 
                type="password" 
                value={formData.password}
                onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
            />
            <button 
                type="submit" 
                disabled={signUpMutation.isPending}
            >
                {signUpMutation.isPending ? 'Signing up...' : 'Sign Up'}
            </button>
        </form>
    )
}\`\`\``}
                />
            </div>

            <div className="mt-10" id="creating-hooks">
                <h5>Creating Custom API Hooks</h5>
                <p>
                    You can create custom hooks for your API endpoints. Here&apos;s the pattern used in this project:
                </p>
                
                <SyntaxHighlighter language="ts">{`// src/hooks/api/useMyFeature.ts
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { apiGetMyData, apiCreateMyData } from '@/services/MyService'

// Query Keys - helps with cache management
export const myFeatureKeys = {
    all: ['my-feature'] as const,
    lists: () => [...myFeatureKeys.all, 'list'] as const,
    list: (params: Record<string, unknown>) => [...myFeatureKeys.lists(), params] as const,
}

// Query Hook
export const useMyData = (params: Record<string, unknown> = {}) => {
    return useQuery({
        queryKey: myFeatureKeys.list(params),
        queryFn: () => apiGetMyData(params),
        staleTime: 1000 * 60 * 5, // 5 minutes
    })
}

// Mutation Hook
export const useCreateMyData = () => {
    const queryClient = useQueryClient()
    
    return useMutation({
        mutationFn: (data: MyDataType) => apiCreateMyData(data),
        onSuccess: () => {
            // Invalidate and refetch related queries
            queryClient.invalidateQueries({ queryKey: myFeatureKeys.all })
        },
    })
}`}</SyntaxHighlighter>
            </div>

            <div className="mt-10" id="cache-management">
                <h5>Cache Management</h5>
                <p>
                    TanStack Query provides powerful cache management capabilities:
                </p>
                
                <SyntaxHighlighter language="ts">{`import { useQueryClient } from '@tanstack/react-query'

const MyComponent = () => {
    const queryClient = useQueryClient()

    // Invalidate specific queries (triggers refetch)
    const refreshCustomers = () => {
        queryClient.invalidateQueries({ queryKey: ['customers'] })
    }

    // Update cache directly (optimistic updates)
    const updateCustomerCache = (customerId: string, newData: Customer) => {
        queryClient.setQueryData(['customers', 'detail', customerId], newData)
    }

    // Remove from cache
    const removeFromCache = () => {
        queryClient.removeQueries({ queryKey: ['customers'] })
    }

    return (
        <div>
            <button onClick={refreshCustomers}>Refresh Customers</button>
        </div>
    )
}`}</SyntaxHighlighter>
            </div>

            <div className="mt-10" id="error-handling">
                <h5>Error Handling</h5>
                <p>
                    TanStack Query provides built-in error handling with retry logic:
                </p>
                
                <SyntaxHighlighter language="ts">{`const { data, error, isError, refetch } = useCustomers()

if (isError) {
    return (
        <div>
            <p>Error: {error?.message}</p>
            <button onClick={() => refetch()}>Try Again</button>
        </div>
    )
}`}</SyntaxHighlighter>
            </div>

            <div className="mt-10" id="devtools">
                <h5>DevTools</h5>
                <p>
                    TanStack Query DevTools are automatically included in development mode. 
                    Look for the TanStack Query icon in the bottom corner of your browser 
                    to inspect queries, mutations, and cache state.
                </p>
            </div>

            <div className="mt-10" id="migration">
                <h5>Migration from Direct API Calls</h5>
                <p>
                    You can gradually migrate from direct API calls to TanStack Query. 
                    Both approaches can coexist in your project:
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                    <div>
                        <h6>Before (Direct API calls)</h6>
                        <SyntaxHighlighter language="ts">{`const [data, setData] = useState([])
const [loading, setLoading] = useState(false)

useEffect(() => {
    const fetchData = async () => {
        setLoading(true)
        try {
            const response = await apiGetCustomers()
            setData(response.list)
        } catch (error) {
            console.error(error)
        } finally {
            setLoading(false)
        }
    }
    fetchData()
}, [])`}</SyntaxHighlighter>
                    </div>
                    <div>
                        <h6>After (TanStack Query)</h6>
                        <SyntaxHighlighter language="ts">{`const { 
    data: response, 
    isLoading 
} = useCustomers()

const data = response?.list || []

// That's it! Error handling, 
// caching, and loading states 
// are handled automatically`}</SyntaxHighlighter>
                    </div>
                </div>
            </div>

            <div className="mt-10" id="best-practices">
                <h5>Best Practices</h5>
                <ul>
                    <li><strong>Use Query Keys Consistently:</strong> Organize your query keys in a structured way</li>
                    <li><strong>Set Appropriate Stale Times:</strong> Balance freshness with performance</li>
                    <li><strong>Invalidate Related Queries:</strong> Keep related data in sync after mutations</li>
                    <li><strong>Handle Loading States:</strong> Provide good UX during data fetching</li>
                    <li><strong>Use Optimistic Updates:</strong> For better perceived performance</li>
                    <li><strong>Leverage DevTools:</strong> Debug and optimize your queries</li>
                </ul>
            </div>

            <div className="mt-10" id="official-docs">
                <h5>Official Documentation</h5>
                <p>
                    For more advanced features and detailed documentation, visit the{' '}
                    <a
                        href="https://tanstack.com/query/latest"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        TanStack Query Documentation
                    </a>
                    .
                </p>
            </div>
        </>
    )
}

export default Page