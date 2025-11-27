import Basepage from "./basepage";


class Login extends Basepage{
    clickLogin(){
        cy.xpath('//*[@id="anonLogin"]/a').click({force:true})
    }

    enterEmail(email){
        cy.get('.iweb-input').type(email);
    }

    enterPassword(password){
        cy.get('.iweb-input-wrapper index_module_password__3bfb1909').type(password);
    }

    cilcksubmit(){
        cy.get('.iweb-button-mask').contains('LOGIN').click();
    }

    verifyLoginError(){
        cy.contains('Please enter valied phone number').should('be.visible');
    }

    phoneInput(){
        return cy.xpath('/html/body/div[4]/div/div/div/div/div/div/div/div[2]/div/div[2]/div[1]/div[2]/div/input');
    }

    sendCodebtn(){
        return cy.contains('button', 'Send code via SMS');
    }

    errorMessage(){
        return cy.contains("Please enter a valid phone number"); 
    }

    successMessage(){
        return cy.contains("We have sent a code"); 
    }
}

export default Login;