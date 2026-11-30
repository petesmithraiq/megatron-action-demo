const axios = require("axios");

axios.get("https://testapi.com").then((res) => console.log(res.status));
