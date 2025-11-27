import Basepage from "./basepage";

class Homepage extends Basepage{

    savemoreonapp(){
        cy.xpath('//*[@id="topActionDownload"]/span').click();
    }

    becomeaseller(){
        cy.xpath('//*[@id="topActionSell"]/a').click();
    }

    Helpsupport(){
        cy.xpath('//*[@id="topActionCustomCare"]').click();
    }

    languagebtn(){
        cy.xpath('').click();
    }
    serchbar(){
        return cy.xpath('//*[@id="q"]');
    }

    serchbtn(){
       return cy.xpath('//*[@id="topActionHeader"]/div/div[2]/div/div[2]/div/form/div/div[2]/a').click();
    }

    performserch(keyword){
        this.serchbar().type(keyword);
        this.serchbtn();
    }

    cartbtn(){
        cy.xpath('//*[@id="topActionHeader"]/div/div[2]/div/div[3]/a/span[1]/svg').click();

    }
} 
export default Homepage;