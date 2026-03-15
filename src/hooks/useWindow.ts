const useWindow = () => {
    // 是否桌面端
    try {
        return aardio.desktop ?? false;
    } catch (e) {
        return false;
    }
}

export default useWindow
