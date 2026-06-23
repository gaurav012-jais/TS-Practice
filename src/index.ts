const user = document.querySelector("#user") as HTMLInputElement;
const maincontainer = document.querySelector(".main_container") as HTMLElement;
const formsubmit = document.querySelector("#form") as HTMLFormElement;

interface UserData {
  id: number;
  url: string;
  avatar_url: string;
  location: string;
  login: string;
}

async function mycustomUser<T>(url: string, option?: RequestInit): Promise<T> {
  const response = await fetch(url, option);
  if (!response.ok) {
    throw Error("network Error");
  }

  const data = response.json();
  console.log(data);

  return data;
}
const showResult = (users: UserData) => {
  maincontainer.insertAdjacentHTML(
    "beforeend",
    `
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
    `,
  );
};

function fetchData(url: string) {
  mycustomUser<UserData[]>(url, {}).then((userinfo) => {
    for (const users of userinfo) {
      showResult(users);
      console.log("login" + users.login);
    }
  });
}

fetchData("https://api.github.com/users");
