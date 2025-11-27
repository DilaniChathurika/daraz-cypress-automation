import { before } from "lodash";
import Basepage from "../pages/basepage";
import Login from "../pages/darazloginpage";
import { users } from "systeminformation";

const base=new Basepage();
const login=new Login();
describe('Daraze Login Automation Test',()=>{

    beforeEach(()=>{
        base.navigate();
        login.clickLogin();
    });
    
    it('valid Login Test',()=>{
        cyan.fixture('validuser').then(user=>{
            login.enterEmail(user.email);
            login.enterPassword(user.password);
            login.cilcksubmit();

            //Assertion for successful login
            

        });
    });

   it('Invalied login Tests',()=>{
    cy.fixture('invalidUsers').then((users)=>{
        users.forEach(user=>{
            login.enterEmail(user.email);
            login.enterPassword(user.password);
            login.cilcksubmit();

            //Assertion for error
            login.verifyLoginError().should('contai','incorrect');

            cy.reload();
            login.clickLogin();
            
        })
    })
   })

});