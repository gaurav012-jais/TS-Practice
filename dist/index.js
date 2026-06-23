"use strict";
const user = document.querySelector("#user");
const maincontainer = document.querySelector(".main_container");
const formsubmit = document.querySelector("#form");
async function mycustomUser(url, option) {
    const response = await fetch(url, option);
    if (!response.ok) {
        throw Error("network Error");
    }
    const data = response.json();
    console.log(data);
    return data;
}
const showResult = (users) => {
    maincontainer.insertAdjacentHTML("beforeend", `
    <div class="card">
      <img src="${users.avatar_url}" alt="${users.login}" />
      <hr/>

      <div class="footercard">
        <img src="${users.avatar_url}" alt="${users.login}" />

        <a href="${users.url}" target="_blank">
          ${users.login}
        </a>
      </div>
    </div>
    `);
};
function fetchData(url) {
    mycustomUser(url, {}).then((userinfo) => {
        for (const users of userinfo) {
            showResult(users);
            console.log("login" + users.login);
        }
    });
}
fetchData("https://api.github.com/users");
//# sourceMappingURL=index.js.map