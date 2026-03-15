import {useState} from 'react'
import IconButton from '@/layouts/components/IconButton'
import {useSelector} from 'react-redux'
import AmisRender from '@/components/AmisRender'
import useSetting from "@/hooks/useSetting";

const UserButton = () => {
    const {userInfo} = useSelector((state: GlobalState) => state)
    const {getSetting} = useSetting()
    const darkTheme = () => getSetting('system_theme_setting.topTheme') == 'dark' && getSetting('system_theme_setting.layoutMode') != 'double'

    const UserIcon = () => {
        return (<IconButton icon={'streamline-color:user-circle-single'} title={'登录'}/>)
    }

    const UserInfo = () => {
        return (<div className="user-navbar bg-transparent h-full cursor-pointer min-w-[120px]" style={darkTheme() ? {
            // @ts-ignore
            '--colors-neutral-text-1': '#fff',
        } : {}} hidden={userInfo ? '' : 'hidden'}>
            <AmisRender className="h-full !text-white min-w-[120px]" schema={userInfo?.menus}/>
        </div>)
    }

    return ( UserIcon() )
}
export default UserButton
