module.exports = {
    name: 'clientReady',
    once: true,
    execute(client) {
        const status = `Placeholder Status`;
        client.user.setActivity(status);
    },
}