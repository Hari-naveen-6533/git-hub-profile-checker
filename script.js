let search=document.querySelector(".search");
let usernameinp=document.querySelector(".usernameinp")
let card=document.querySelector(".card")


function getProfileData(username) {
    return fetch(`https://api.github.com/users/${username}`).then(raw => {
    if (!raw.ok) throw new Error("user not found.");
    return raw.json();
});
}

    function getRepos(username){
       return fetch(`https://api.github.com/users/${username}/repos?sort=updated`).then((raw) => {
         if(!raw.ok) throw new Error("Failed to fetch repos...");
         return  raw.json()

    });
    }

    function decorateProfileData(details){
      console.log(details);
      let data=`   </div> <img src="${details.avatar_url}" alt="GitHub Avatar" class="w-28 h-28 rounded-full border border-gray-700">
        
        <!-- Info -->
        <div class="flex-1">
          <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <h3 class="text-2xl font-semibold text-gray-100">${details.name}</h3>
            <a href="https://github.com/${details.login}" target="_blank" class="text-blue-500 text-sm hover:underline">${details.login}</a>
          </div>
          <p class="text-gray-400 text-sm mt-2">${details.bio}</p>

          <div class="flex flex-wrap gap-6 mt-4 text-sm text-gray-400">
            <p>📍${details.location ? details.location :" no location mentioned" }</p>
            <p>📧 ${details.email ? details.email : "no email mentioned"}</p>
            <p>🔗 <a href="#" class="text-blue-500 hover:underline">github.blog</a></p>
            <p>${details.blog}</p>
          </div>
        </div>
      </div>

      <hr class="border-gray-800 my-6">

      <!-- Stats -->
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
        <div class="bg-[#0d1117] border border-gray-800 rounded-lg py-4">
          <p class="text-gray-400 text-sm">Public Repos</p>
          <p class="text-xl font-semibold text-gray-100">${details.public_repos ? details.public_repos: "no public repos"}</p>
        </div>
        <div class="bg-[#0d1117] border border-gray-800 rounded-lg py-4">
          <p class="text-gray-400 text-sm">Followers</p>
          <p class="text-xl font-semibold text-gray-100">${details.followers}</p>
        </div>
        <div class="bg-[#0d1117] border border-gray-800 rounded-lg py-4">
          <p class="text-gray-400 text-sm">Following</p>
          <p class="text-xl font-semibold text-gray-100">${details.following}</p>
        </div>
        <div class="bg-[#0d1117] border border-gray-800 rounded-lg py-4">
          <p class="text-gray-400 text-sm">Gists</p>
          <p class="text-xl font-semibold text-gray-100">${details.public_gists ? details.gists: " "}</p>
        </div>
      </div>

     `;
        card.innerHTML=data;
    }

search.addEventListener("click", function(){
     let username=usernameinp.value.trim();
     if(username.length>0){
        getProfileData(username).then(data=>{
         decorateProfileData(data);

        })
     } else {
        alert("username can't be empty");
     }
});




