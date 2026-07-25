const showNotification = (title: string, body: string) => {
    if (Notification.permission === "granted") {
        new Notification(title, {
            body,
            icon: "/favicon.ico",
        });
    }
};

export default showNotification;