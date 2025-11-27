import Basepage from "./basepage";

class SignUp extends Basepage{
    
    clickLogin(){
        return cy.xpath('//*[@id="anonLogin"]/a').click({force:true})
    }

    clicksignup(){
        return cy.contains("Sign Up"); // better selector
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

export default SignUp;
