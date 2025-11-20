
import { fileURLToPath } from 'url'; 
import { dirname } from 'path'; 
import { Builder, By, until } from 'selenium-webdriver'; 
import assert from 'assert'; 
 
// Define __dirname manually 
const __filename = fileURLToPath(import.meta.url); 
const __dirname = dirname(__filename); 
 
async function runTest() { 
  // Define driver here 
  let driver = await new Builder().forBrowser('chrome').build(); 
 
  try { 
    // Use __dirname (not dirname) 
    await driver.get('file://' + __dirname + '/index.html'); 
 
    // Find input elements 
    const num1 = await driver.findElement(By.id('num1')); 
    await num1.sendKeys('50'); 
 
    const num2 = await driver.findElement(By.id('num2')); 
    await num2.sendKeys('10'); 
 
    // Click the "Add" button 
    const addButton = await driver.findElement(By.id('add')); 
    await addButton.click(); 
 
    // Verify the result 
    const result = await driver.findElement(By.id('result')); 
    const text = await result.getText(); 
 
    assert.strictEqual(text, '60', 'Sum calculation is incorrect'); 
    console.log('✅ Test passed: Sum is correct'); 
  } catch (error) { 
    console.error('❌ Test failed:', error); 
  } finally { 
    console.log('Press any key to exit...'); 
    process.stdin.setRawMode(true); 
    process.stdin.resume(); 
    process.stdin.on('data', async () => { 
      await driver.quit(); 
      process.exit(0); 
    }); 
  } 
} 
runTest();