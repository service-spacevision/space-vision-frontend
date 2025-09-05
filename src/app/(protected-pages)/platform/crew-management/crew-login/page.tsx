'use client'

import { useState } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { motion } from 'framer-motion'
import { HiOutlineUser, HiOutlineGlobeAlt, HiOutlineSparkles } from 'react-icons/hi'
import { RiSpaceShipLine, RiWifiLine } from 'react-icons/ri'
import { TbNetwork, TbSatellite } from 'react-icons/tb'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'
import { Form, FormItem } from '@/components/ui/Form'
import Logo from '@/components/template/Logo'
import { crewLoginSchema } from './utils'
import type { CrewLoginFormData } from './types'

const CrewLoginPage = () => {
    const [isLoading, setIsLoading] = useState(false)
    
    const {
        control,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<CrewLoginFormData>({
        resolver: zodResolver(crewLoginSchema),
        defaultValues: {
            hotspotUsername: '',
        },
    })

    const onSubmit = async (data: CrewLoginFormData) => {
        setIsLoading(true)
        try {
            // Here you would typically make an API call to authenticate the crew member
            console.log('Crew login attempt:', data)
            
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 2000))
            
            // Handle successful login
            alert(`Welcome aboard, ${data.hotspotUsername}!`)
            
        } catch (error) {
            console.error('Login failed:', error)
            alert('Login failed. Please check your credentials and try again.')
        } finally {
            setIsLoading(false)
        }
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
                {/* Stars */}
                {[...Array(50)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-1 h-1 bg-white rounded-full opacity-60"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                        }}
                        animate={{
                            opacity: [0.3, 1, 0.3],
                            scale: [0.5, 1, 0.5],
                        }}
                        transition={{
                            duration: Math.random() * 3 + 2,
                            repeat: Infinity,
                            delay: Math.random() * 2,
                        }}
                    />
                ))}

                {/* Floating Satellites and Elements */}
                <motion.div
                    className="absolute top-20 left-10 text-blue-300 opacity-30"
                    animate={satelliteAnimation}
                >
                    <TbSatellite size={40} />
                </motion.div>

                <motion.div
                    className="absolute top-32 right-20 text-purple-300 opacity-40"
                    animate={floatingAnimation}
                >
                    <TbSatellite size={35} />
                </motion.div>

                <motion.div
                    className="absolute bottom-32 left-20 text-cyan-300 opacity-25"
                    animate={{
                        ...floatingAnimation,
                        transition: { ...floatingAnimation.transition, delay: 1 }
                    }}
                >
                    <RiSpaceShipLine size={45} />
                </motion.div>

                <motion.div
                    className="absolute top-1/2 right-10 text-blue-400 opacity-20"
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
            <div className="relative z-10 flex items-center justify-center min-h-screen p-4">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="w-full max-w-md"
                >
                    {/* Login Card */}
                    <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-8 space-y-8">
                        {/* Logo and Header */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="text-center space-y-4"
                        >
                            <div className="flex justify-center mb-4">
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
                                        <Logo type="streamline" mode="light" logoWidth={60} logoHeight={60} />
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
                                className="text-3xl font-bold text-white mb-2"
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
                                <RiWifiLine className="text-lg" />
                                <span className="text-sm font-medium">Secure Hotspot Access</span>
                                <HiOutlineSparkles className="text-lg" />
                            </motion.div>
                        </motion.div>

                        {/* Form */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.8 }}
                        >
                            <Form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                                <div className="space-y-2">
                                    <label className="text-blue-100 font-medium flex items-center space-x-2">
                                        <HiOutlineUser className="text-lg" />
                                        <span>Enter your Hotspot Username:</span>
                                    </label>
                                    
                                    <FormItem
                                        invalid={Boolean(errors.hotspotUsername)}
                                        errorMessage={errors.hotspotUsername?.message}
                                    >
                                        <Controller
                                            name="hotspotUsername"
                                            control={control}
                                            render={({ field }) => (
                                                <div className="relative">
                                                    <Input
                                                        {...field}
                                                        type="text"
                                                        autoComplete="username"
                                                        placeholder="crew.member.01"
                                                        className="bg-white/20 border-white/30 text-white placeholder:text-blue-200 focus:bg-white/30 focus:border-blue-400 rounded-xl h-12 text-lg font-medium backdrop-blur-sm"
                                                        prefix={<HiOutlineGlobeAlt className="text-blue-300 text-xl" />}
                                                        disabled={isLoading || isSubmitting}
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

                                <motion.div
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                >
                                    <Button
                                        type="submit"
                                        variant="solid"
                                        loading={isLoading || isSubmitting}
                                        disabled={isLoading || isSubmitting}
                                        className="w-full h-12 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold text-lg rounded-xl shadow-lg transition-all duration-300 transform hover:shadow-xl"
                                        icon={
                                            !isLoading && !isSubmitting ? (
                                                <motion.div
                                                    animate={{ x: [0, 5, 0] }}
                                                    transition={{ duration: 1.5, repeat: Infinity }}
                                                >
                                                    <RiSpaceShipLine className="text-xl" />
                                                </motion.div>
                                            ) : undefined
                                        }
                                    >
                                        {isLoading || isSubmitting ? 'Connecting to Network...' : 'Login'}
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
                            <div className="flex items-center justify-center space-x-4 text-blue-200 text-sm">
                                <div className="flex items-center space-x-1">
                                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                                    <span>Network Online</span>
                                </div>
                                <div className="flex items-center space-x-1">
                                    <TbSatellite className="text-blue-300" />
                                    <span>Signal Strong</span>
                                </div>
                            </div>
                            
                            <p className="text-blue-300/70 text-xs">
                                Secure connection to Space Vision Network
                            </p>
                        </motion.div>
                    </div>

                    {/* Additional decorative elements */}
                    <motion.div
                        className="mt-8 text-center"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.4 }}
                    >
                        <div className="inline-flex items-center space-x-2 text-blue-300/50 text-sm">
                            <HiOutlineSparkles />
                            <span>Powered by Space Vision Technology</span>
                            <HiOutlineSparkles />
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </div>
    )
}

export default CrewLoginPage
