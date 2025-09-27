import axios1 from "axios";
/**
 * Api to generate token
 * @param {number, month, year, name} card Card to create token for
 * @param {string} key Secret Key for Stripe
 * @returns {object} {tokenid (tok_)}
 */
export function tokens(
  card,
  key = "sk_test_xnGBUPuA42usZIkiLjKJSzoS00kDhw2iwi"
  // key = "sk_live_CXb0kUPBDI9aOomn5EtOYZV400XSnA7kOH"
) {
  return axios1.post(
    "https://api.stripe.com/v1/tokens",
    "card[number]=" +
      encodeURIComponent(card.number) +
      "&" +
      "card[exp_month]=" +
      encodeURIComponent(card.month) +
      "&" +
      "card[exp_year]=" +
      encodeURIComponent(card.year) +
      "&" +
      "card[name]=" +
      encodeURIComponent(card.name) +
      "card[cvc]=" +
      encodeURIComponent(card.cvc),
    {
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        // Authorization: "Bearer " + key,
        Authorization: "Bearer sk_live_CXb0kUPBDI9aOomn5EtOYZV400XSnA7kOH",
      },
    }
  );
}
/**
 * Save card using customers API
 * @param {tokenId, email} param0 tokenId = tokens from the tokenAPI, email = user email
 * @param {string} key stripe secret key
 * @returns {object} {customerId (cus_)}
 */
export function customers(
  { tokenId, email },
  key = "sk_live_CXb0kUPBDI9aOomn5EtOYZV400XSnA7kOH"
  // key = "sk_test_xnGBUPuA42usZIkiLjKJSzoS00kDhw2iwi"
) {
  console.log("wha");
  return axios1.post(
    "https://api.stripe.com/v1/customers",
    "source=" +
      encodeURIComponent(tokenId) +
      "&" +
      "email=" +
      encodeURIComponent(email),
    {
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Authorization: "Bearer " + key,
        // Authorization: 'Bearer sk_live_CXb0kUPBDI9aOomn5EtOYZV400XSnA7kOH',
      },
    }
  );
}
/**
 *
 * @param {tokenId, amount, user, customerId} param0 tokenId if the card is not saved and customerId if saved card
 * @param {string} key Stripe secret key
 * @returns {object} {charge_id: chr_}
 */
export function charges(
  {
    amount,
    user = {
      first_name: "FName",
      last_name: "LName",
      email: "example@example.com",
      id: "",
    },
    tokenId,
    customerId = null,
  },
  // key = "sk_test_xnGBUPuA42usZIkiLjKJSzoS00kDhw2iwi"
  key = "sk_live_CXb0kUPBDI9aOomn5EtOYZV400XSnA7kOH"
) {
  const myAmount = parseFloat(amount).toFixed(2);
  const AMT =
    myAmount.indexOf(".") !== -1
      ? myAmount.split(".").join("")
      : myAmount + "00";
  const data1 = tokenId
    ? "amount=" +
      encodeURIComponent(AMT) +
      "&" +
      "currency=" +
      encodeURIComponent("AUD") +
      "&" +
      "description=" +
      encodeURIComponent(
        "Charge from your order at Classibazaar App. Name: " +
          user.first_name +
          " " +
          user.last_name +
          " email:" +
          user.email +
          " event id: " +
          user.id
      ) +
      "&" +
      "statement_descriptor=" +
      encodeURIComponent("CHR_CLASSIDEALS") +
      "&" +
      "source=" +
      encodeURIComponent(tokenId)
    : "amount=" +
      encodeURIComponent(AMT) +
      "&" +
      "currency=" +
      encodeURIComponent("AUD") +
      "&" +
      "description=" +
      encodeURIComponent(
        "Charge from your order at Classibazaar App. Name: " +
          user.first_name +
          " " +
          user.last_name +
          " email:" +
          user.email +
          " token customers: " +
          customerId
      ) +
      "&" +
      "statement_descriptor=" +
      encodeURIComponent("CHR_CLASSIBAZAAR") +
      "&" +
      "customer=" +
      encodeURIComponent(customerId);
  return axios1.post("https://api.stripe.com/v1/charges", data1, {
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      // Authorization: "Bearer " + key,
      Authorization: "Bearer sk_live_CXb0kUPBDI9aOomn5EtOYZV400XSnA7kOH",
    },
  });
}
