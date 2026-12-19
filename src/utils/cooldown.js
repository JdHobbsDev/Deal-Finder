
function checkCooldown(lastUsed, cooldown) {
    const currentTime = Date.now();
    const timeDifference = currentTime - lastUsed;
    const remainingTime = cooldown - timeDifference;

    return {
        onCooldown: remainingTime > 0,
        remainingTime: Math.max(0, remainingTime)
    };
}

function formatTime(milliseconds) {
    const hours = Math.floor(milliseconds / (1000 * 60 * 60));
    const minutes = Math.floor((milliseconds % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((milliseconds % (1000 * 60)) / 1000);

    return { hours, minutes, seconds };
}

module.exports = {
    checkCooldown,
    formatTime
};
