import classNames from 'classnames'
import { APP_NAME } from '@/constants/app.constant'
import Image from 'next/image'
import type { CommonProps } from '@/@types/common'

interface LogoProps extends CommonProps {
    type?: 'full' | 'streamline'
    mode?: 'light' | 'dark'
    imgClass?: string
    logoWidth?: number
    logoHeight?: number
    logoPath?: string // Allow custom logo path
}

const LOGO_SRC_PATH = '/img/logo/'

const Logo = (props: LogoProps) => {
    const {
        type = 'full',
        mode = 'light',
        className,
        imgClass,
        style,
        logoWidth,
        logoHeight,
        logoPath,
    } = props

    const width = logoWidth || (type === 'full' ? 80 : 48)
    const height = logoHeight || (type === 'full' ? 80 : 48)

    // Helper function to get logo source with fallback paths
    const getLogoSrc = (filename: string) => {
        return logoPath || `${LOGO_SRC_PATH}${filename}`
    }

    return (
        <div className={classNames('logo flex items-center', className)} style={style}>
            {mode === 'light' && (
                <>
                    <Image
                        className={classNames(
                            'transition-all duration-200',
                            type === 'full' ? 'block' : 'hidden',
                            imgClass,
                        )}
                        src={getLogoSrc('space-vision-logo-light-full.png')}
                        alt={`${APP_NAME} logo`}
                        width={width}
                        height={height}
                        priority
                    />
                    <Image
                        className={classNames(
                            'transition-all duration-200',
                            type === 'streamline' ? 'block' : 'hidden',
                            imgClass,
                        )}
                        src={getLogoSrc('space-vision-logo-light-streamline.png')}
                        alt={`${APP_NAME} logo`}
                        width={width}
                        height={height}
                        priority
                    />
                </>
            )}
            {mode === 'dark' && (
                <>
                    <Image
                        className={classNames(
                            'transition-all duration-200',
                            type === 'full' ? 'block' : 'hidden',
                            imgClass,
                        )}
                        src={getLogoSrc('space-vision-logo-dark-full.png')}
                        alt={`${APP_NAME} logo`}
                        width={width}
                        height={height}
                        priority
                    />
                    <Image
                        className={classNames(
                            'transition-all duration-200',
                            type === 'streamline' ? 'block' : 'hidden',
                            imgClass,
                        )}
                        src={getLogoSrc('space-vision-logo-dark-streamline.png')}
                        alt={`${APP_NAME} logo`}
                        width={width}
                        height={height}
                        priority
                    />
                </>
            )}
        </div>
    )
}

export default Logo
