import IconButton from '@/layouts/components/IconButton'
import useDesktop from "@/hooks/useDesktop";
import {useEffect, useState} from "react";

const WindowButton = () => {

    const [zoomed, setZoomed] =  useState('mdi-light:square');
    const [titled, setTitled] = useState('最大化');

    useEffect(() => {
        async function fetchZoomed() {
            try {
                if (await aardio?.isZoomed()) {
                    setZoomed('ion:ios-browsers-outline');
                    setTitled('向下还原');
                } else {
                    setZoomed('mdi-light:square');
                    setTitled('最大化');
                }
            } catch (error) {
                setZoomed('mdi-light:square');
                setTitled('最大化');
            }
        }
        fetchZoomed().then();
    }, []);

    const isDesktop = useDesktop();

    const IconButtons = [
        <IconButton icon="line-md:reddit-circle-loop" onClick="" title="智能助手" hidden={!isDesktop ? 'hidden' : ''}/>,
        <IconButton icon="bitcoin-icons:minus-outline" onClick={() => {
            aardio?.hitMin();
        }} title="最小化" hidden={!isDesktop ? 'hidden' : ''}/>,
        <IconButton icon={zoomed} onClick={async() => {
            if (await aardio?.isZoomed()) {
                setZoomed('mdi-light:shape-square');
                setTitled('最大化');
            } else {
                setZoomed('ion:ios-browsers-outline');
                setTitled('向下还原');
            }
            aardio?.hitMax();
        }} title={titled} hidden={!isDesktop ? 'hidden' : ''}/>,
        <IconButton icon="bitcoin-icons:cross-outline" onClick={() => {
            aardio?.close();
        }} title="关闭" hidden={!isDesktop ? 'hidden' : ''}/>,
    ];

    return (IconButtons)
}

export default WindowButton
