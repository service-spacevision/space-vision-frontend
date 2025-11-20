'use client'

import { useEffect } from 'react'
import QRCode from 'qrcode'
import type { StoredPin } from '../types'

interface PinPrintViewProps {
    pins: StoredPin[]
    vesselName?: string
}

const PinPrintView = ({ pins, vesselName }: PinPrintViewProps) => {
    useEffect(() => {
        // Generate QR codes for all pins
        pins.forEach((pin, index) => {
            const canvas = document.getElementById(`qr-${index}`) as HTMLCanvasElement
            if (canvas) {
                const loginUrl = `http://hotspot.info/login?username=${pin.username}&password=${pin.password}`
                QRCode.toCanvas(canvas, loginUrl, {
                    width: 100,
                    margin: 0,
                    errorCorrectionLevel: 'H',
                    color: {
                        dark: '#000000',  // Black for QR dots
                        light: '#ffffff'  // White background
                    }
                })
            }
        })
    }, [pins])

    // Format date
    const formatDate = (date: Date) => {
        return new Intl.DateTimeFormat('en-US', {
            month: '2-digit',
            day: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        }).format(date)
    }

    // Get data limit display
    const getDataLimitDisplay = (pin: StoredPin) => {
        if (!pin.limitBytesTotal) return 'N/A'
        const gb = parseInt(pin.limitBytesTotal) / 1073741824
        return `${gb.toFixed(1)} GiB`
    }

    // Get validity period based on profile name
    const getValidityPeriod = (pin: StoredPin) => {
        const profileName = pin.profile?.toLowerCase() || ''
        
        // If no profile, return N/A
        if (!profileName) return 'N/A'
        
        // Check for specific patterns in the profile name
        if (profileName.includes('monthly')) {
            return 'Monthly'
        } else if (profileName.includes('30d') || profileName.includes('30 d') || profileName.includes('-30d')) {
            return '30 Days'
        } else if (profileName.includes('weekly') || profileName.includes('7d') || profileName.includes('7 d') || profileName.includes('-weekly')) {
            return '7 Days'
        } else if (profileName.includes('daily') || profileName.includes('1d') || profileName.includes('1 d') || profileName.includes('-daily')) {
            return 'Daily'
        } else if (profileName.includes('365d') || profileName.includes('yearly') || profileName.includes('-yearly')) {
            return '365 Days'
        } else if (profileName.includes('general') && !profileName.includes('-')) {
            // "General" profile without any suffix - likely yearly/long term
            return 'Monthly'
        }
        
        // If no pattern matches, return the original profile name
        return pin.profile || 'N/A'
    }

    return (
        <div className="print-container">
            <style jsx global>{`
                @media print {
                    body * {
                        visibility: hidden;
                    }
                    .print-container,
                    .print-container * {
                        visibility: visible;
                    }
                    .print-container {
                        position: absolute;
                        left: 0;
                        top: 0;
                        width: 100%;
                    }
                    @page {
                        size: A4;
                        margin: 10mm;
                    }
                }

                .pin-voucher {
                    break-inside: avoid;
                    page-break-inside: avoid;
                }
            `}</style>

            {/* Header - only on first page */}
            <div className="text-center mb-6 pb-4 border-b-2 border-gray-300">
                <h1 className="text-2xl font-bold text-gray-800">
                    {vesselName
                        ? `${vesselName} - Access Vouchers`
                        : 'Access Vouchers'}
                </h1>
                <p className="text-sm text-gray-600 mt-1">
                    Generated: {formatDate(new Date())}
                </p>
            </div>

            {/* Vouchers Grid - 3 columns */}
            <div className="grid grid-cols-3 gap-3">
                {pins.map((pin, index) => (
                    <div
                        key={pin.id}
                        className="pin-voucher border-2 border-black rounded-xl p-3 bg-white"
                    >
                        {/* Header: Logo and Voucher Number */}
                        <div className="flex justify-between items-start">
                            <div className="flex items-center mb-3">
                                <img
                                    src="/img/logo/space-vision-logo-dark-full.png"
                                    alt="Space Vision Logo"
                                    className="h-20 w-auto"
                                />
                            </div>
                            <div className="text-xs font-bold text-gray-600">
                                [{index + 1}]
                            </div>
                        </div>

                        {/* Brand Name - Center */}
                        <div className="text-center mb-3">
                            <div className="font-bold text-lg text-gray-800">
                                Space Vision
                            </div>
                        </div>

                        {/* Credentials and QR Code - Side by Side */}
                        <div className="flex gap-2 mb-3">
                            {/* Credentials - Left Side */}
                            <div className="flex-1 space-y-2">
                                <div>
                                    <div className="text-xs text-gray-600 font-medium mb-0.5">
                                        Username
                                    </div>
                                    <div className="bg-white border border-black rounded px-2 py-1 text-center font-mono text-xs font-bold text-gray-800">
                                        {pin.username}
                                    </div>
                                </div>
                                <div>
                                    <div className="text-xs text-gray-600 font-medium mb-0.5">
                                        Password
                                    </div>
                                    <div className="bg-white border border-black rounded px-2 py-1 text-center font-mono text-xs font-bold text-gray-800">
                                        {pin.password}
                                    </div>
                                </div>
                            </div>

                            {/* QR Code - Right Side */}
                            <div className="flex items-center">
                                <div className="bg-white rounded-lg p-1.5 border-2 border-black shadow-sm">
                                    <canvas
                                        id={`qr-${index}`}
                                        className="rounded"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Plan Details */}
                        <div className="text-center border-t border-black pt-2">
                            <div className="font-bold text-sm text-gray-800">
                                {pin.profile || pin.server ? (
                                    <>
                                        {getValidityPeriod(pin)}
                                        {pin.limitBytesTotal && (
                                            <> {getDataLimitDisplay(pin)}</>
                                        )}
                                    </>
                                ) : (
                                    'Standard Access'
                                )}
                            </div>
                            <div className="text-xs text-gray-600 mt-0.5">
                                Login: http://hotspot.info
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Footer */}
            <div className="mt-6 pt-4 border-t border-gray-300 text-center text-xs text-gray-500">
                <p>
                    Please keep your credentials secure. Do not share with
                    others.
                </p>
            </div>
        </div>
    )
}

export default PinPrintView
