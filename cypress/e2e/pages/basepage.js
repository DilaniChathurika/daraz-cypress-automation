class Basepage{
    navigate(){
        cy.visit("https://www.daraz.lk/",{ timeout: 60000 });
    }
}

export default Basepage;