/**
 * Validates an IP address format
 */
export const isValidIpAddress = (ip: string): boolean => {
    const ipRegex = /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/
    return ipRegex.test(ip)
}

/**
 * Validates a port number
 */
export const isValidPort = (port: number): boolean => {
    return port >= 1 && port <= 65535
}

/**
 * Formats a date string for display
 */
export const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    })
}

/**
 * Generates a connection string for Mikrotik API
 */
export const generateConnectionString = (routerIp: string, apiPort: number): string => {
    return `${routerIp}:${apiPort}`
}

/**
 * Sanitizes vessel name for API calls
 */
export const sanitizeVesselName = (vesselName: string): string => {
    return vesselName.trim().replace(/\s+/g, ' ')
}