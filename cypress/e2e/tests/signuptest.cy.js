import SignUp from "../pages/darazsignup";

const signup = new SignUp();

describe("Sign Up validation", () => {

  let phoneData;

  before(() => {
    cy.fixture("phoneNumbers").then((data) => {
      phoneData = data;
    });
  });

  beforeEach(() => {
    cy.visit("https://daraz.lk");
    signup.clickLogin();
    signup.clicksignup();
  });

  it("validate phone numbers", () => {

    Object.entries(phoneData).forEach(([type, number]) => {

      cy.log(`Testing: ${type} => ${number}`);

      signup.phoneInput().clear().type(number);
      signup.sendCodebtn().click();

      if (type === "valid") {
        signup.successMessage().should("be.visible");
      } else {
        signup.errorMessage().should("be.visible");
      }
    });

  });
});
