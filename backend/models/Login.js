const createLoginModel = (data) => {
    return {
        email: data.email,
        username: data.username,
        loginDate: new Date().toLocaleString(),
        deviceInfo: data.userAgent || "Web Browser"
    };
};

module.exports = createLoginModel;