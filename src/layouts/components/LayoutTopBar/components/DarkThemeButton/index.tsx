import IconButton from '@/layouts/components/IconButton'
import useSetting from '@/hooks/useSetting'
import useTheme from '@/hooks/useTheme'

const DarkThemeButton = () => {
    const {getSetting} = useSetting()
    const {setDarkTheme} = useTheme()

    const toggleDarkTheme = () => {
        setDarkTheme(!getSetting('system_theme_setting.darkTheme'))
    }

    if (getSetting('system_theme_setting.followSystemTheme')) {
        return null
    }

    return (
        <IconButton icon={getSetting('system_theme_setting.darkTheme') ? 'line-md:moon-alt-to-sunny-outline-loop-transition' : 'line-md:moon-rising-loop'}
                    onClick={() => toggleDarkTheme()} title={getSetting('system_theme_setting.darkTheme') ? '白天' : '夜晚'}/>
    )
}

export default DarkThemeButton
