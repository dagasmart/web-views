import {Layout} from 'antd'
import LayoutMenu from '@/layouts/components/LayoutMenu'
import LayoutLogo from '@/layouts/components/LayoutLogo'
import LayoutBreadcrumb from '@/layouts/components/LayoutBreadcrumb'
import LayoutTopBar from '@/layouts/components/LayoutTopBar'
import {useState} from 'react'
import CollapseTrigger from '@/layouts/components/CollapseTrigger'
import LayoutContent from '@/layouts/components/LayoutContent'
import useSetting from '@/hooks/useSetting'

const {Header, Sider, Content} = Layout

// 默认布局
const DefaultLayout = () => {
    const {getSetting} = useSetting()
    const [collapsed, setCollapsed] = useState(false)

    const darkSider = () => {
        return getSetting('system_theme_setting.darkTheme') ? null : getSetting('system_theme_setting.siderTheme');
    }

    const darkTop = () => {
        return getSetting('system_theme_setting.darkTheme') ? null : getSetting('system_theme_setting.topTheme');
    }

    const darkMain = () => {
        return getSetting('system_theme_setting.darkTheme') ? null : getSetting('system_theme_setting.mainTheme');
    }

    return (
        <Layout className="h-screen overflow-hidden">
            <Layout>
                <Header className={'h-[52px] leading-none flex justify-between items-center ant-layout-header-' + darkTop() + ' border-b p-0'}>
                    <div className="flex h-full items-center">
                        <LayoutLogo onlyLogo={collapsed}/>
                    </div>
                    <div className="flex h-full items-center">
                        400-000000
                    </div>
                    <LayoutTopBar/>
                </Header>
                <Content className={'ant-layout-content-' + darkMain() || 'light' + ' overflow-hidden'}>
                    <LayoutContent/>
                </Content>
            </Layout>
        </Layout>
    )
}

export default DefaultLayout
