import {Layout} from 'antd'
import LayoutLogo from '@/layouts/components/LayoutLogo'
import LayoutContent from '@/layouts/components/LayoutContent'
import LayoutTopBar from '@/layouts/components/LayoutTopBar'
import useSetting from '@/hooks/useSetting'
import LayoutTopMenu from '@/layouts/components/LayoutMenu/top'

const {Header, Content} = Layout

// 顶部布局
const TopLayout = () => {
    const {getSetting} = useSetting()

    const darkTop = () => {
        return getSetting('system_theme_setting.darkTheme') ? null : getSetting('system_theme_setting.topTheme');
    }

    const border = darkTop() ? '' : ' ant-layout-top-dark border-b'

    return (
        <Layout className="h-screen overflow-hidden">
            <Header className={'h-[65px] flex p-0 justify-between items-center leading-none ant-layout-header-' + darkTop() + border}>
                <div className="flex h-full flex-1">
                    <LayoutLogo/>
                    <div className="leading-[64px] h-full flex-1">
                        <LayoutTopMenu theme={ darkTop() || 'light' }/>
                    </div>
                </div>
                <LayoutTopBar/>
            </Header>
            <Content className={`theme-top-layout${(getSetting('system_theme_setting.darkTheme') ? '-dark' : '')} overflow-hidden`}>
                <LayoutContent/>
            </Content>
        </Layout>
    )
}

export default TopLayout
