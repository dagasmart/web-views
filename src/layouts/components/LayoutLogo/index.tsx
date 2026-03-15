import {Image} from 'antd'
import useSettings from '@/hooks/useSetting'

// Logo
const LayoutLogo = ({onlyLogo = false}) => {
    const {getSetting} = useSettings()

    // Logo 宽度
    const width = onlyLogo ? ' w-full' : ' w-[220px]'
    // 文字颜色
    const textColor = () => {
        if (getSetting('system_theme_setting.darkTheme')) {
            return 'text-[var(--colors-brand-1)]'
        } else {
            if (getSetting('system_theme_setting.layoutMode') == 'default') {
                if (getSetting('system_theme_setting.siderTheme') !== 'light') {
                    return 'text-[var(--colors-brand-9)]';
                } else {
                    return 'text-[var(--colors-brand-2)]';
                }
            }
            if (getSetting('system_theme_setting.layoutMode') == 'top-mix') {
                if (getSetting('system_theme_setting.topTheme') !== 'light') {
                    return 'text-[var(--colors-brand-9)]';
                } else {
                    return 'text-[var(--colors-brand-2)]';
                }
            }
            if (getSetting('system_theme_setting.layoutMode') == 'top') {
                if (getSetting('system_theme_setting.topTheme') !== 'light') {
                    return 'text-[var(--colors-brand-9)]';
                } else {
                    return 'text-[var(--colors-brand-2)]';
                }
            }
            return 'text-[var(--colors-brand-2)]';
        }
    }

    return (
        <div className={'h-[65px] flex justify-center items-center' + width}>
            {getSetting('logo') &&
                <div className="w-[35px]" title={getSetting('app_name')}>
                    <Image width={35} preview={false} src={getSetting('logo')}/>
                </div>
            }
            {onlyLogo ||
                <div className={'text-xl font-medium ml-2 truncate ' + textColor()} style={{textShadow:'1px 1px 2px #0003'}}>{getSetting('app_name')}</div>}
        </div>
    )
}

export default LayoutLogo
