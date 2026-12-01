import { test, expect } from '@playwright/test';
import { DemoPage } from '../pages/DemoPage';
test('DEMO-1 AC-01 email is required',async ({page})=>{const demo=new DemoPage(page);await demo.open();await expect(demo.email).toHaveJSProperty('required',true);await expect.poll(()=>demo.email.evaluate(el=>(el as HTMLInputElement).validity.valueMissing)).toBe(true);});
