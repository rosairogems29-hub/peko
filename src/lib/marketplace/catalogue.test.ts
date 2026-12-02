import { describe, expect, it } from 'vitest';
import { products, filterProducts, cartTotal, launchReadiness, marketplaceCategories } from './catalogue';
describe('Marketplace rules', () => {
  it('activates Shopping and Gifts only', () => {
    expect([...marketplaceCategories]).toEqual(['Shopping','Gifts']);
  });
  it('keeps recommendations under the requested Rs. 10,000 budget', () => {
    const results=filterProducts(products,'gift under Rs. 10,000');
    expect(results.length).toBe(5);
    expect(results.some(item => item.id === 'watch')).toBe(false);
    expect(results.every(item => item.price <= 10000)).toBe(true);
  });
  it('normal shopping adds no automatic wrapping or card costs', () => {
    expect(cartTotal([{productId:'roses',quantity:2},{productId:'headphones',quantity:1}],products)).toBe(18390);
  });
  it('requires 500 genuine approved active in-stock listings for launch', () => {
    const genuine={approved:true,active:true,stock:1,sample:false};
    expect(launchReadiness(Array.from({length:499},()=>genuine))).toEqual({ready:499,remaining:1,canLaunch:false});
    expect(launchReadiness(Array.from({length:500},()=>genuine)).canLaunch).toBe(true);
  });
  it('does not count fake inventory or sample products toward launch', () => {
    expect(launchReadiness([{approved:true,active:true,stock:1000,sample:true},{approved:false,active:true,stock:1,sample:false},{approved:true,active:false,stock:1,sample:false},{approved:true,active:true,stock:0,sample:false}])).toEqual({ready:0,remaining:500,canLaunch:false});
  });
});
