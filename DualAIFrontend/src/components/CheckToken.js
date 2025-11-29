export const isToken = () => {
    const token = localStorage.getItem("token");
    if (token) {
        return token;
    }
}