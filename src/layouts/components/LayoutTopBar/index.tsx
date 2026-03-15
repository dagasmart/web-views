import AmisRender from '@/components/AmisRender'
import RefreshButton from '@/layouts/components/LayoutTopBar/components/RefreshButton'
import FullscreenButton from '@/layouts/components/LayoutTopBar/components/FullscreenButton'
import SettingButton from '@/layouts/components/LayoutTopBar/components/SettingButton'
import WindowButton from '@/layouts/components/LayoutTopBar/components/WindowButton'
import UserButton from '@/layouts/components/LayoutTopBar/components/UserButton'
import useSetting from '@/hooks/useSetting'
import DarkThemeButton from '@/layouts/components/LayoutTopBar/components/DarkThemeButton'
import LocaleButton from '@/layouts/components/LayoutTopBar/components/LocaleButton'

// 顶部导航栏
const LayoutTopBar = () => {
    const {getSetting} = useSetting()

    return (
        <div className="h-full flex justify-around items-center">
            {/* prependNav */}
            {getSetting('nav.prependNav') && <AmisRender schema={getSetting('nav.prependNav')}/>}

            {getSetting('layout.header.refresh') && <RefreshButton/>}
            {getSetting('layout.header.dark') && <DarkThemeButton/>}
            {getSetting('layout.header.full_screen') && <FullscreenButton/>}
            {getSetting('layout.header.locale_toggle') && <LocaleButton/>}
            {getSetting('layout.header.theme_config') && <SettingButton/>}

            {/* appendNav */}
            {getSetting('nav.appendNav') && <AmisRender schema={getSetting('nav.appendNav')}/>}

            {<UserButton/>}

            {<WindowButton/>}
        </div>
    )
}

export default LayoutTopBar
