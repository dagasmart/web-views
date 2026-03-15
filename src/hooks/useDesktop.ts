const useDesktop = () => {
    // 是否桌面端
    try {
        return aardio.isDesktop ?? false;
    } catch (e) {
        return false;
    }
}

export default useDesktop
