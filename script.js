const enableBtn = document.getElementById("enableBtn");
const notifyBtn = document.getElementById("notifyBtn");
enableBtn.addEventListener("click", () => {
    Notification.requestPermission().then(permission => {
        if (permission === "granted") {
            notifyBtn.disabled = false;
            alert("Notifications enabled!");
        } else {
            alert("Permission denied!");
        }
    });
});
notifyBtn.addEventListener("click", () => {
    new Notification("👋 Hey there!", {
        body: "This is your notification!"
    });
});
