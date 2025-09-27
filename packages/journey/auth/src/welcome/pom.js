class WelcomePOM {
  googleId = "welcome-google-btn";
  appleId = "welcome-apple-btn";
  signinId = "welcome-signin-btn";
  signupId = "welcome-signup-btn";
  async pressGoogleBtn() {
    await element(by.id(this.googleId)).tap();
  }
  async pressAppleBtn() {
    await element(by.id(this.appleId)).tap();
  }
  async pressSigninBtn() {
    await element(by.id(this.signinId)).tap();
  }
  async pressSignupBtn() {
    await element(by.id(this.signupId)).tap();
  }
}
module.exports = new WelcomePOM();
