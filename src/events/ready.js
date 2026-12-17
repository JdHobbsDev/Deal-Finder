module.exports = {
    name: 'ready',
    once: true,
    execute(client) {
        const status = `Placeholder Status`;
        client.user.setActivity(status);
    },
};