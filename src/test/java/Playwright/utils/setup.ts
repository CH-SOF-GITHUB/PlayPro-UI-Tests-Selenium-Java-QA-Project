import {chromium} from 'playwright';

const connectToBrowser = async (capability: any) => {
    if (!capability) {
        throw new Error('LambdaTest capability is undefined. Vérifiez le mapping des capabilities.');
    }
    return await chromium.connect(
        `wss://cdp.lambdatest.com/playwright?capabilities=${encodeURIComponent(JSON.stringify(capability))}`
    );
}

export default connectToBrowser;