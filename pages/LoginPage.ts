import { Locator, Page } from "@playwright/test";

export class LoginPage{
     readonly page:Page;
     readonly userNameInput:Locator;       
               
     constructor(page : Page)    {
        this.page = page;  
        this.userNameInput = page.locator("#username");                           
     }     


}      


 
     


