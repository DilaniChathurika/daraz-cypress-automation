import BasePage from "./basepage";

class ProductPage extends BasePage {

    addToCartBtn() {
        return cy.xpath('//button[contains(@class,"add-to-cart")]');
    }

    goToCartBtn() {
        return cy.xpath('//a[contains(text(),"Go To Cart")]');
    }

    addProductToCart() {
        this.addToCartBtn().click({ force:true });

        cy.wait(2000);
        this.goToCartBtn().click({ force:true });
    }

}

export default ProductPage;
