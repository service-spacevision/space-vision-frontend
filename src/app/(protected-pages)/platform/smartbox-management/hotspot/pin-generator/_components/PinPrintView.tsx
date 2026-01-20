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
                    width: 70,
                    margin: 0,
                    errorCorrectionLevel: 'M',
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
                    * {
                        -webkit-print-color-adjust: exact !important;
                        print-color-adjust: exact !important;
                    }
                    
                    html, body {
                        height: auto;
                        overflow: visible;
                        margin: 0;
                        padding: 0;
                        background: white !important;
                    }
                    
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
                        background: white !important;
                    }
                    
                    @page {
                        size: A4;
                        margin: 6mm;
                    }
                    
                    /* Reduce spacing in print */
                    .print-header {
                        margin-bottom: 0.5rem !important;
                        padding-bottom: 0.25rem !important;
                    }
                    
                    .pin-voucher {
                        break-inside: avoid;
                        page-break-inside: avoid;
                    }
                }
            `}</style>

            {/* Header - only on first page */}
            <div className="print-header text-center mb-2 pb-1 border-b border-gray-300">
                <h1 className="text-lg font-bold text-gray-800">
                    {vesselName
                        ? `${vesselName} - Access Vouchers`
                        : 'Access Vouchers'}
                </h1>
                <p className="text-[10px] text-gray-600 mt-0.5">
                    Generated: {formatDate(new Date())}
                </p>
            </div>

            {/* Vouchers Grid - 4 columns for 16 pins */}
            <div className="grid grid-cols-4 gap-1.5">
                {pins.map((pin, index) => (
                    <div
                        key={pin.id}
                        className="pin-voucher border-2 border-black rounded-lg p-1.5 bg-white"
                    >
                        {/* Header: Logo and Voucher Number */}
                        <div className="flex justify-between items-start mb-1">
                            <div className="flex items-center">
                                <img
                                    src="/img/logo/space-vision-logo-dark-full.png"
                                    alt="Space Vision Logo"
                                    className="h-10 w-auto"
                                />
                            </div>
                            <div className="text-[9px] font-bold text-gray-600">
                                [{index + 1}]
                            </div>
                        </div>

                        {/* Brand Name - Center */}
                        <div className="text-center mb-1">
                            <div className="font-bold text-xs text-gray-800">
                                Space Vision
                            </div>
                        </div>

                        {/* Credentials and QR Code - Side by Side */}
                        <div className="flex gap-1 mb-1">
                            {/* Credentials - Left Side */}
                            <div className="flex-1 space-y-1">
                                <div>
                                    <div className="text-[8px] text-gray-600 font-medium mb-0.5">
                                        Username
                                    </div>
                                    <div className="bg-white border border-black rounded px-1 py-0.5 text-center text-[9px] font-bold text-gray-800" style={{ fontFamily: '"Times New Roman", Times, serif' }}>
                                        {pin.username}
                                    </div>
                                </div>
                                <div>
                                    <div className="text-[8px] text-gray-600 font-medium mb-0.5">
                                        Password
                                    </div>
                                    <div className="bg-white border border-black rounded px-1 py-0.5 text-center text-[9px] font-bold text-gray-800" style={{ fontFamily: '"Times New Roman", Times, serif' }}>
                                        {pin.password}
                                    </div>
                                </div>
                            </div>

                            {/* QR Code - Right Side */}
                            <div className="flex items-center">
                                <div className="bg-white rounded p-0.5 border border-black shadow-sm">
                                    <canvas
                                        id={`qr-${index}`}
                                        className="rounded"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Plan Details */}
                        <div className="text-center border-t border-black pt-1">
                            <div className="font-bold text-[10px] text-gray-800">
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
                            <div className="text-[8px] text-gray-600 mt-0.5">
                                Login: hotspot.info
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default PinPrintView
