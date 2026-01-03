
//required->is function it's a node js function it use to include module present in extenal or seperate file 
//require function write as-require('')
//@playwright/test->it include playwright test module and all its scripts inside this script that is ('my_first_test') and now i can use any of the scripts any of module under the playwright test pakage 
//all the pakage and script under the playwright i just need the testa and expect module
//test script ->will be use -create the test and stucture of the test
//expect is used to run the assertion or add any checks
//const is keyword in js to declear a veriable or constant
//in our code we declear as const becouse we dont want to change this variable throught-out the code 
//require-> is a node js built in function used to load module present in separate file hare we are loading test and expect module from the playwright package
//Note-required is node.js function its not a javascript fuction
//function write as -> const{}
  
//STEP 1-ADD MODULE IN PLAYWRIGHT/TEST
const {test,expect}=require('@playwright/test')
// we can use above line or we can use follow line also both line meaning is same 
//import {test ,expect} from '@playwright/test'
 // we import (function which is present in hello.js file)
//use required and give the location of the scriot or module first so use (./folder name/scipt name)
//NOTE-when we use (../) it show all other folder name when we use 1 dot the it show test folder name only and for 2-dot it show external folder name also
// we use const variable 
//in js we can use let,var,const (let & var -is change later on , const-not changeable throught-out code )

const{hello,HelloWorld}=require('./hello')

//call the function from demo folder
//when i call hello() function it call f1 function same when we call helloworld it call f2 function 
//console write as->console.log();
console.log(hello());
console.log(HelloWorld());

//STEP 2-CRAETE A TEST BLOCK -> -test(title,testFunction)
//create test block in play write-> test()//in test block first give the title of the test i.g- test('my first test')
//in block-add comma & create js anonymous function for that we just give ()  & create allow symbol by using equals sign & greater than symbol so this create a allow symbol and then a curly bracket 
 //  use fixture content in block i.e. ({page})
//in curly brases add-page + function i.e. page.goto('')
//async->the async keyword before a function makes the function return a promise
// //await -> the await keyword before a function make the function wait for a promise

test('my first test', async({page}) => {
   await page.goto('https://www.google.com/')
   await expect(page).toHaveTitle('Google')
})