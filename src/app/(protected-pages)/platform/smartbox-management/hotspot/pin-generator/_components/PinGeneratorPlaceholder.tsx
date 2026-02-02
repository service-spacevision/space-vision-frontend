'use client'

import Card from '@/components/ui/Card'
import { HiKey, HiShieldCheck, HiLockClosed, HiClipboardList } from 'react-icons/hi'

const PinGeneratorPlaceholder = () => {
    return (
        <Card className="h-fit border-dashed border-2 border-gray-200 bg-gradient-to-br from-gray-50 to-white">
            <div className="text-center py-16">
                {/* Animated Icon Group */}
                <div className="flex justify-center mb-6">
                    <div className="relative animate-pulse">
                        <div className="bg-blue-100 rounded-full p-4">
                            <HiShieldCheck className="text-4xl text-blue-600" />
                        </div>
                        <div className="absolute -top-2 -right-2 bg-green-500 rounded-full p-2">
                            <HiKey className="text-xl text-white" />
                        </div>
                    </div>
                </div>
                
                <h3 className="text-2xl font-bold text-gray-800 mb-3">
                    Secure PIN Management System
                </h3>
                
                <p className="text-gray-600 mb-8 max-w-md mx-auto leading-relaxed">
                    Generate cryptographically secure access credentials for vessel authentication. 
                    Your generated PINs will appear here once created.
                </p>
                
                {/* Feature Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 max-w-lg mx-auto">
                    <div className="bg-white border border-blue-200 p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                        <HiLockClosed className="text-2xl text-blue-600 mx-auto mb-2" />
                        <div className="font-semibold text-blue-800 text-sm">Secure</div>
                        <div className="text-blue-600 text-xs">8-char passwords</div>
                    </div>
                    <div className="bg-white border border-green-200 p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                        <HiClipboardList className="text-2xl text-green-600 mx-auto mb-2" />
                        <div className="font-semibold text-green-800 text-sm">Organized</div>
                        <div className="text-green-600 text-xs">By vessel & KITP</div>
                    </div>
                    <div className="bg-white border border-purple-200 p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                        <HiKey className="text-2xl text-purple-600 mx-auto mb-2" />
                        <div className="font-semibold text-purple-800 text-sm">Instant</div>
                        <div className="text-purple-600 text-xs">Generate up to 50</div>
                    </div>
                </div>

                {/* Getting Started */}
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-4 max-w-md mx-auto">
                    <h4 className="font-semibold text-gray-800 mb-2">Getting Started</h4>
                    <ol className="text-left text-sm text-gray-600 space-y-1">
                        <li>1. Enter vessel name and KITP number</li>
                        <li>2. Specify number of PINs needed</li>
                        <li>3. Click &ldquo;Generate PINs&rdquo;</li>
                        <li>4. View and manage your credentials</li>
                    </ol>
                </div>
            </div>
        </Card>
    )
}

export default PinGeneratorPlaceholder
