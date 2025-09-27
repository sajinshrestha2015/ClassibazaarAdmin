class OnBoardingPOM {
  // all the testIDs used in the screen
  skipId = "onboarding-skip-btn";
  nextId = "onboarding-next-btn";
  doneId = "onboarding-done-btn";

  // all the methods that can help to trigger actions
  async pressSkipBtn() {
    await element(by.id(this.skipId)).tap();
  }
  async pressNextBtn() {
    await element(by.id(this.nextId)).tap();
  }
  async pressGetStartedBtn() {
    await element(by.id(this.doneId)).tap();
  }
  async quickRun() {
    var y = Math.random();
    if (y < 0.5) {
      await this.pressNextBtn();
      await this.pressNextBtn();
      await this.pressGetStartedBtn();
    } else {
      await this.pressSkipBtn();
      await this.pressGetStartedBtn();
    }
  }
}
module.exports = new OnBoardingPOM();
