import Becomeseller from "../pages/becomeseller.js"

describe('Become a seller test',()=>{
    const bs=new Becomeseller();
    

    it('Verify button',()=>{
        bs.navigate();
        bs.clickbecomesbutton();
    });
});