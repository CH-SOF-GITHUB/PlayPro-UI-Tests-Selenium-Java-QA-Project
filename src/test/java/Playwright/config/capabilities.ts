const capability = [
    {
        browserName: 'Chrome',
        browserVersion: 'latest',
        'LT:Options': {
            platform: 'Windows 10',
            build: 'Playwright LambdaTest Build',
            name: 'Lambdatest Example Test - Chrome',
            user: process.env.LT_USERNAME,
            accessKey: process.env.LT_ACCESS_KEY,
            network: true,
            video: true, // ✅ Active la vidéo
            console: true,
            visual: true, // ✅ Active les captures d'écran par commande
            tunnel: false,
            accessibility: true,
            smartUIProjectName: 'Playwright Smart UI'
        },
    },
    {
        browserName: 'MicrosoftEdge',
        browserVersion: 'latest',
        'LT:Options': {
            platform: 'Windows 10',
            build: 'Playwright LambdaTest Build',
            name: 'Lambdatest Example Test - Edge',
            user: process.env.LT_USERNAME,
            accessKey: process.env.LT_ACCESS_KEY,
            network: true,
            video: true, // ✅ Active la vidéo
            console: true,
            visual: true, // ✅ Active les captures d'écran par commande
            tunnel: false,
            accessibility: true,
            smartUIProjectName: 'Playwright Smart UI'
        },
    }];

export default capability;
