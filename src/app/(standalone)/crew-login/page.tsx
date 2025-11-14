'use client'

import { useState, useEffect } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { motion } from 'framer-motion'
import { HiOutlineUser, HiOutlineGlobeAlt, HiOutlineSparkles, HiOutlineLockClosed, HiOutlineEye, HiOutlineEyeOff } from 'react-icons/hi'
import { RiSpaceShipLine, RiWifiLine } from 'react-icons/ri'
import { TbNetwork, TbSatellite } from 'react-icons/tb'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'
import { Form, FormItem } from '@/components/ui/Form'
import Logo from '@/components/template/Logo'
import { useCrewLogin } from './_api/useCrew'
import { crewLoginSchema } from './utils'
import type { CrewLoginFormData, CrewLoginResponse } from './types'
import { CrewDashboard } from './_components'

const CrewLoginPage = () => {
    const [loginData, setLoginData] = useState<CrewLoginResponse | null>(null)
    const [showPassword, setShowPassword] = useState(false)
    const [stars, setStars] = useState<Array<{ left: string; top: string; delay: number; duration: number }>>([])
    
    const crewLoginMutation = useCrewLogin()
    
    // Generate stars only on client side to avoid hydration mismatch
    useEffect(() => {
        const generateStars = () => {
            return Array.from({ length: 50 }, () => ({
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                delay: Math.random() * 2,
                duration: Math.random() * 3 + 2,
            }))
        }
        setStars(generateStars())
    }, [])
    
    const {
        control,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<CrewLoginFormData>({
        resolver: zodResolver(crewLoginSchema),
        defaultValues: {
            username: '',
            password: '',
        },
    })

    const onSubmit = async (data: CrewLoginFormData) => {
        try {
            const response = await crewLoginMutation.mutateAsync({
                username: data.username,
                password: data.password,
            })
            
            if (response.success) {
                setLoginData(response)
                console.log('Crew login successful:', response)
            }
            
        } catch (error) {
            console.error('Login failed:', error)
            // Error is already handled in the mutation's onError
        }
    }

    // If login is successful, show the dashboard
    if (loginData) {
        return (
            <CrewDashboard 
                loginData={loginData} 
                onLogout={() => setLoginData(null)} 
            />
        )
    }

    // Floating animation variants
    const floatingAnimation = {
        y: [0, -10, 0],
        transition: {
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
        }
    }

    const satelliteAnimation = {
        rotate: [0, 360],
        transition: {
            duration: 20,
            repeat: Infinity,
            ease: "linear"
        }
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 relative overflow-hidden">
            {/* Animated Background Elements */}
            <div className="absolute inset-0 overflow-hidden">
                {/* Stars - only render after client-side hydration */}
                {stars.length > 0 && stars.map((star, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-1 h-1 bg-white rounded-full opacity-60"
                        style={{
                            left: star.left,
                            top: star.top,
                        }}
                        animate={{
                            opacity: [0.3, 1, 0.3],
                            scale: [0.5, 1, 0.5],
                        }}
                        transition={{
                            duration: star.duration,
                            repeat: Infinity,
                            delay: star.delay,
                        }}
                    />
                ))}

                {/* Floating Satellites and Elements */}
                <motion.div
                    className="absolute top-20 left-10 text-blue-300 opacity-30 hidden md:block"
                    animate={satelliteAnimation}
                >
                    <TbSatellite size={40} />
                </motion.div>

                <motion.div
                    className="absolute top-32 right-20 text-purple-300 opacity-40 hidden lg:block"
                    animate={floatingAnimation}
                >
                    <TbSatellite size={35} />
                </motion.div>

                <motion.div
                    className="absolute bottom-32 left-20 text-cyan-300 opacity-25 hidden lg:block"
                    animate={{
                        ...floatingAnimation,
                        transition: { ...floatingAnimation.transition, delay: 1 }
                    }}
                >
                    <RiSpaceShipLine size={45} />
                </motion.div>

                <motion.div
                    className="absolute top-1/2 right-10 text-blue-400 opacity-20 hidden xl:block"
                    animate={{
                        ...floatingAnimation,
                        transition: { ...floatingAnimation.transition, delay: 2 }
                    }}
                >
                    <TbNetwork size={50} />
                </motion.div>

                {/* Network Grid Lines */}
                <svg className="absolute inset-0 w-full h-full opacity-10">
                    <defs>
                        <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
                            <path d="M 50 0 L 0 0 0 50" fill="none" stroke="currentColor" strokeWidth="1" className="text-blue-300"/>
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#grid)" />
                </svg>
            </div>

            {/* Main Content */}
            <div className="relative z-10 flex items-center justify-center min-h-screen p-4 sm:p-6 md:p-8">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="w-full max-w-md"
                >
                    {/* Login Card */}
                    <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl sm:rounded-3xl shadow-2xl p-6 sm:p-8 space-y-6 sm:space-y-8">
                        {/* Logo and Header */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="text-center space-y-3 sm:space-y-4"
                        >
                            <div className="flex justify-center mb-3 sm:mb-4">
                                <div className="relative">
                                    <motion.div
                                        animate={{
                                            rotate: [0, 5, -5, 0],
                                        }}
                                        transition={{
                                            duration: 4,
                                            repeat: Infinity,
                                            ease: "easeInOut"
                                        }}
                                    >
                                        <Logo type="streamline" mode="light" logoWidth={50} logoHeight={50} className="sm:w-[60px] sm:h-[60px]" />
                                    </motion.div>
                                    
                                    {/* Orbital Ring */}
                                    <motion.div
                                        className="absolute inset-0 border-2 border-blue-400/30 rounded-full"
                                        style={{ transform: 'scale(1.5)' }}
                                        animate={{ rotate: 360 }}
                                        transition={{
                                            duration: 10,
                                            repeat: Infinity,
                                            ease: "linear"
                                        }}
                                    >
                                        <div className="absolute top-0 left-1/2 w-2 h-2 bg-blue-400 rounded-full transform -translate-x-1/2 -translate-y-1/2" />
                                    </motion.div>
                                </div>
                            </div>

                            <motion.h1 
                                className="text-2xl sm:text-3xl font-bold text-white mb-2"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.4 }}
                            >
                                Crew Login
                            </motion.h1>
                            
                            <motion.div 
                                className="flex items-center justify-center space-x-2 text-blue-200"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.6 }}
                            >
                                <RiWifiLine className="text-base sm:text-lg" />
                                <span className="text-xs sm:text-sm font-medium">Secure Hotspot Access</span>
                                <HiOutlineSparkles className="text-base sm:text-lg" />
                            </motion.div>
                        </motion.div>

                        {/* Error Message */}
                        {crewLoginMutation.isError && (
                            <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="bg-red-500/20 border border-red-500/50 rounded-xl p-3 text-red-200 text-xs sm:text-sm text-center"
                            >
                                Invalid username or password. Please check your credentials and try again.
                            </motion.div>
                        )}

                        {/* Form */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.8 }}
                        >
                            <Form onSubmit={handleSubmit(onSubmit)} className="space-y-4 sm:space-y-6">
                                <div className="space-y-2">
                                    <label className="text-blue-100 font-medium flex items-center space-x-2 text-sm sm:text-base">
                                        <HiOutlineUser className="text-base sm:text-lg" />
                                        <span>Username:</span>
                                    </label>
                                    
                                    <FormItem
                                        invalid={Boolean(errors.username)}
                                        errorMessage={errors.username?.message}
                                    >
                                        <Controller
                                            name="username"
                                            control={control}
                                            render={({ field }) => (
                                                <div className="relative">
                                                    <Input
                                                        {...field}
                                                        type="text"
                                                        autoComplete="username"
                                                        placeholder="Enter your username"
                                                        className="bg-white/20 border-white/30 text-white placeholder:text-blue-200 focus:bg-white/30 focus:border-blue-400 rounded-xl h-11 sm:h-12 text-base sm:text-lg font-medium backdrop-blur-sm"
                                                        prefix={<HiOutlineGlobeAlt className="text-blue-300 text-lg sm:text-xl" />}
                                                        disabled={crewLoginMutation.isPending || isSubmitting}
                                                    />
                                                    
                                                    {/* Connection indicator */}
                                                    <motion.div
                                                        className="absolute right-3 top-1/2 transform -translate-y-1/2"
                                                        animate={{
                                                            scale: [1, 1.2, 1],
                                                            opacity: [0.5, 1, 0.5],
                                                        }}
                                                        transition={{
                                                            duration: 2,
                                                            repeat: Infinity,
                                                        }}
                                                    >
                                                        <div className="w-2 h-2 bg-green-400 rounded-full" />
                                                    </motion.div>
                                                </div>
                                            )}
                                        />
                                    </FormItem>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-blue-100 font-medium flex items-center space-x-2 text-sm sm:text-base">
                                        <HiOutlineLockClosed className="text-base sm:text-lg" />
                                        <span>Password:</span>
                                    </label>
                                    
                                    <FormItem
                                        invalid={Boolean(errors.password)}
                                        errorMessage={errors.password?.message}
                                    >
                                        <Controller
                                            name="password"
                                            control={control}
                                            render={({ field }) => (
                                                <div className="relative">
                                                    <Input
                                                        {...field}
                                                        type={showPassword ? "text" : "password"}
                                                        autoComplete="current-password"
                                                        placeholder="Enter your password"
                                                        className="bg-white/20 border-white/30 text-white placeholder:text-blue-200 focus:bg-white/30 focus:border-blue-400 rounded-xl h-11 sm:h-12 text-base sm:text-lg font-medium backdrop-blur-sm pr-12"
                                                        prefix={<HiOutlineLockClosed className="text-blue-300 text-lg sm:text-xl" />}
                                                        disabled={crewLoginMutation.isPending || isSubmitting}
                                                    />
                                                    <button
                                                        type="button"
                                                        onClick={() => setShowPassword(!showPassword)}
                                                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-blue-300 hover:text-blue-100 focus:outline-none"
                                                        disabled={crewLoginMutation.isPending || isSubmitting}
                                                    >
                                                        {showPassword ? (
                                                            <HiOutlineEyeOff className="text-lg sm:text-xl" />
                                                        ) : (
                                                            <HiOutlineEye className="text-lg sm:text-xl" />
                                                        )}
                                                    </button>
                                                </div>
                                            )}
                                        />
                                    </FormItem>
                                </div>

                                <motion.div
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                >
                                    <Button
                                        type="submit"
                                        variant="solid"
                                        loading={crewLoginMutation.isPending || isSubmitting}
                                        disabled={crewLoginMutation.isPending || isSubmitting}
                                        className="w-full h-11 sm:h-12 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold text-base sm:text-lg rounded-xl shadow-lg transition-all duration-300 transform hover:shadow-xl"
                                        icon={
                                            !crewLoginMutation.isPending && !isSubmitting ? (
                                                <motion.div
                                                    animate={{ x: [0, 5, 0] }}
                                                    transition={{ duration: 1.5, repeat: Infinity }}
                                                >
                                                    <RiSpaceShipLine className="text-lg sm:text-xl" />
                                                </motion.div>
                                            ) : undefined
                                        }
                                    >
                                        {crewLoginMutation.isPending || isSubmitting ? 'Connecting...' : 'Login'}
                                    </Button>
                                </motion.div>
                            </Form>
                        </motion.div>

                        {/* Footer Info */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1.2 }}
                            className="text-center space-y-2"
                        >
                            <div className="flex items-center justify-center space-x-3 sm:space-x-4 text-blue-200 text-xs sm:text-sm">
                                <div className="flex items-center space-x-1">
                                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                                    <span className="hidden xs:inline">Network Online</span>
                                    <span className="xs:hidden">Online</span>
                                </div>
                                <div className="flex items-center space-x-1">
                                    <TbSatellite className="text-blue-300" />
                                    <span className="hidden xs:inline">Signal Strong</span>
                                    <span className="xs:hidden">Strong</span>
                                </div>
                            </div>
                            
                            <p className="text-blue-300/70 text-[10px] sm:text-xs">
                                Secure connection to Space Vision Network
                            </p>
                        </motion.div>
                    </div>

                    {/* Additional decorative elements */}
                    <motion.div
                        className="mt-6 sm:mt-8 text-center"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.4 }}
                    >
                        <div className="inline-flex items-center space-x-2 text-blue-300/50 text-xs sm:text-sm">
                            <HiOutlineSparkles className="hidden xs:inline" />
                            <span>Powered by Space Vision Technology</span>
                            <HiOutlineSparkles className="hidden xs:inline" />
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </div>
    )
}

export default CrewLoginPage
