import {fixture} from './fixture.mjs'
const demo=await fixture()
console.log('Local test site',demo.origin)
console.log('Demo dashboard',demo.origin+'/admin')
console.log('Use synthetic data only. Press Ctrl+C to stop.')
for(const signal of ['SIGINT','SIGTERM'])process.once(signal,demo.close)
