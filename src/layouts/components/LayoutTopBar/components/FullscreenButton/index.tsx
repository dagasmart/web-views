import {useFullscreen} from 'ahooks'
import IconButton from '@/layouts/components/IconButton'
import useDesktop from "@/hooks/useDesktop";

const FullscreenButton = () => {
    const [isFullscreen, {toggleFullscreen}] = useFullscreen(document.getElementById('root'))

    const isDesktop = useDesktop()

    return (
        <IconButton icon={isFullscreen ? 'solar:minimize-square-3-line-duotone' : 'solar:maximize-square-3-linear'}
                    onClick={() => toggleFullscreen()} title={isFullscreen ? '还原' : '全屏'} hidden={isDesktop ? 'hidden' : ''}/>
    )
}

export default FullscreenButton
