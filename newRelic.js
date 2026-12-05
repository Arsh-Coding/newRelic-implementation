exports.config = {
    app_name: ['NewRelicTest'],
    license_key: "56b974d10e43fb7bedca87e14fd0625153dcNRAL",
    logging: {
        level: 'info'
    },
    allow_all_headers: true,

    attributes: {
        exclude: [
            'request.headers.authorization',
            'request.headers.cookie',
            'request.parameters.*'
        ]
    }
};