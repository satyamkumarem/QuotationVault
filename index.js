const Instagram = require("./instagram-web-api/index");
const FileCookieStore = require("tough-cookie-filestore2");
const username = process.env['username']
const password = process.env['password']

const cookieStore = new FileCookieStore("./cookies.json");

const client = new Instagram(
  {
    username: username,
    password: password,
    cookieStore,
  },
  {
    language: "en-US",
  }
);

;(async () => {
  await client.login()
  const profile = await client.getProfile()
 
  console.log(profile)
})()