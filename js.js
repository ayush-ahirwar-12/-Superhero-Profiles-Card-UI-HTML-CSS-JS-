const arr = [
    {
      available: true,
      fees: 1000,
      username: "IronMan",
      image: "https://imgs.search.brave.com/AnBRhQnT4fRp7n22w4feg5TU8cnUZOmdeeC2tBjCFZ4/rs:fit:500:0:0:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL00v/TVY1Qk1UUTBOekEy/TnpnME1WNUJNbDVC/YW5CblhrRnRaVGN3/TURreE5USXpNd0BA/Ll9WMV9RTDc1X1VY/ODIwXy5qcGc",
      profession: "Armored Avenger",
      companyName: "Stark Industries / Avengers",
      skills: ["Powered Armor", "Genius Intellect", "Flight", "Advanced Weaponry"],
      description: "Billionaire inventor Tony Stark fights evil in his high-tech suit as the iconic Iron Man."
    },
    {
      available: false,
      fees: 800,
      username: "SpiderMan",
      image: "https://imgs.search.brave.com/q9WonmrCgeO5TBDJRxPT_RtXI8JTB59qFGJKHPbC4vA/rs:fit:500:0:0:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJzLmNvbS9p/bWFnZXMvaGQvc3Bp/ZGVyLW1hbi1waWN0/dXJlcy1vMHNkMjFj/dWdscnZpejNpLmpw/Zw",
      profession: "Web-Slinger",
      companyName: "Friendly Neighborhood Hero",
      skills: ["Wall-Crawling", "Spider-Sense", "Super Strength", "Web-Shooting"],
      description: "Teenager Peter Parker balances school and saving NYC using his amazing spider-powers."
    },
    {
      available: true,
      fees: 1200,
      username: "CaptainMarvel",
      image: "https://imgs.search.brave.com/gmqL_05FQP8_6XjWfVtjNceqRPnnNvMFYlWmcSKrERw/rs:fit:500:0:0:0/g:ce/aHR0cHM6Ly9ldy5j/b20vdGhtYi9kT2d1/RkhQQ0lnSVZoUk04/S05WcHZxU2N4bEk9/LzE1MDB4MC9maWx0/ZXJzOm5vX3Vwc2Nh/bGUoKTptYXhfYnl0/ZXMoMTUwMDAwKTpz/dHJpcF9pY2MoKS9j/YXB0YWlubWFydmVs/NWJhMGZlYzUwNWM4/Zi0yMDAwLWEwZjRm/YzcxZWJhYzQ1YWVi/NTk4YWM2ZTU0YTk2/NzFmLmpwZw",
      profession: "Cosmic Protector",
      companyName: "Alpha Flight Space Station",
      skills: ["Energy Projection", "Flight", "Super Strength", "Cosmic Awareness"],
      description: "Carol Danvers is a powerful cosmic warrior who defends the galaxy from interstellar threats."
    },
    {
      available: true,
      fees: 950,
      username: "BlackPanther",
      image: "https://imgs.search.brave.com/uOdoOQsHsGGD6remWtCBnBF2QKTFyIgXUBrUrKcf5Y0/rs:fit:500:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/bW9zLmNtcy5mdXR1/cmVjZG4ubmV0LzlI/RXF2OXBjY2Nwd1NZ/Y3hjckhnUGUuanBn",
      profession: "King of Wakanda",
      companyName: "Royal Palace of Wakanda",
      skills: ["Enhanced Senses", "Vibranium Suit", "Martial Arts", "Tactical Genius"],
      description: "T’Challa uses his enhanced abilities and Vibranium tech to protect Wakanda and the world."
    },
    {
      available: false,
      fees: 1100,
      username: "DoctorStrange",
      image: "https://imgs.search.brave.com/NE44Hw3fnTxc42HR3bex1JXu7yA_n5qC8dvsT-M6Y0Y/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLmlu/c2lkZXIuY29tLzY3/OWE1ZjY0ZWI0YmUy/ZmZmOWEyYzAyNT93/aWR0aD03MDA",
      profession: "Master of the Mystic Arts",
      companyName: "Sanctum Sanctorum",
      skills: ["Time Manipulation", "Teleportation", "Illusions", "Mystic Shields"],
      description: "Stephen Strange uses his mystical powers to protect reality from magical and interdimensional threats."
    },
    {
      available: true,
      fees: 1050,
      username: "ThorOdinson",
      image: "https://imgs.search.brave.com/Q2ELLeqaaF8mnQqE7sW5qXDAcBDdl-TlcUof2_bVrHo/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzL2FhLzFk/LzI4L2FhMWQyODE3/MmNlZDc4NmMwZjlj/MTUzOWY3ZmQ4MjBi/LmpwZw",
      profession: "God of Thunder",
      companyName: "Asgard / Avengers",
      skills: ["Lightning Control", "Mjolnir Wielding", "Immortality", "Super Strength"],
      description: "As the Asgardian god of thunder, Thor defends the realms with his enchanted hammer, Mjolnir."
    },
    {
      available: false,
      fees: 980,
      username: "HulkSmash",
      image: "https://imgs.search.brave.com/EJBGudqXn41c59i4ypThxSU1VfnB3WVthyT7TptBnVE/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzBiLzYx/LzYyLzBiNjE2MmE5/YjIyZWQyZTI0YzRm/N2RkNmJjMGE0MjE5/LmpwZw",
      profession: "Green Goliath",
      companyName: "Avengers",
      skills: ["Superhuman Strength", "Regeneration", "Gamma Radiation", "Unstoppable Rage"],
      description: "Bruce Banner transforms into the unstoppable Hulk, a force of nature driven by emotion and power."
    },
    {
      available: true,
      fees: 875,
      username: "ScarletWitch",
      image: "https://imgs.search.brave.com/p4kzjDX0m_SCzReVjUyjkXgcufe3qjkDjVqjWnpThPA/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90aGVk/aXJlY3QuczMuYW1h/em9uYXdzLmNvbS9t/ZWRpYS9waG90b3Mv/RXY5QUEyU1ZjQVFD/MTFLLmpwZw",
      profession: "Reality Warper",
      companyName: "Avengers",
      skills: ["Chaos Magic", "Mind Manipulation", "Energy Blasts", "Reality Alteration"],
      description: "Wanda Maximoff wields powerful chaos magic, capable of altering reality and controlling minds."
    },
    {
      available: true,
      fees: 700,
      username: "AntMan",
      image: "https://imgs.search.brave.com/Bp1H8G8JzXoEk0E1NLMrpUEyMoPkFkJAyRjaq2kR1jo/rs:fit:500:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvOTgz/OTgyMjMwL3Bob3Rv/L3BhdWwtcnVkZC1h/dHRlbmRzLXRoZS1w/cmVtaWVyZS1vZi1k/aXNuZXktYW5kLW1h/cnZlbHMtYW50LW1h/bi1hbmQtdGhlLXdh/c3Atb24tanVuZS0y/NS0yMDE4LWluLmpw/Zz9zPTYxMng2MTIm/dz0wJms9MjAmYz1B/TmF6a1plTjFHSFVR/dTl0dk40bnlkS3Zy/UkRFLVJ4SFhrTDVC/SXlyU0ZVPQ",
      profession: "Size-Shifting Hero",
      companyName: "Pym Technologies / Avengers",
      skills: ["Size Manipulation", "Insect Communication", "Quantum Travel", "Sneak Attacks"],
      description: "Scott Lang uses Pym Particles to shrink or grow in size, turning the tiniest advantage into victory."
    },
    {
      available: false,
      fees: 950,
      username: "BlackWidow",
      image: "https://imgs.search.brave.com/Wx3nVM6bfXEjdYXOvGSb9mUyukiU1mUG9mbCoGY98wc/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL00v/TVY1QlpHRmhZelV4/WXprdE1EYzBZUzAw/TVRBNExXRmpPVFl0/TWpRMk5UVmpaREZq/T1RnMFhrRXlYa0Zx/Y0djQC5qcGc",
      profession: "Elite Spy",
      companyName: "S.H.I.E.L.D. / Avengers",
      skills: ["Martial Arts", "Espionage", "Agility", "Stealth" , "hide"],
      description: "Natasha Romanoff is a world-class spy and fighter, using precision and cunning to eliminate threats."
    }
  ];
var sum = "";
var btn = document.querySelector(".btn");
arr.forEach(function(elem,idx){
    sum+=`    <div class="card">
      <div id="topline">
      ${elem.available ? '<button>available</button>' : '<h1></h1>'}
        <h3>$${elem.fees}/hr</h1>
      </div>
      <img src="${elem.image}" alt="">
      <h3 class="fname">${elem.username}</h3>
      <h3 class="prof">${elem.profession}</h3>
      <h3 class="company">${elem.companyName}</h3>
      <div class="skills">
        <h3>${elem.skills[0]}</h3>
        <h3>${elem.skills[1]}</h3>
        <h3>${elem.skills[2]}</h3>
        <h4>+${elem.skills.length-3}</h4>
      </div>
      <p>${elem.description}</p>
      <button id=${idx}>view profile</button>
    </div>
  </div>`
})  ;

document.querySelector("#main").innerHTML = sum;



var full = document.querySelector("#full")
var left=full.childNodes[3].childNodes[1];
var right=full.childNodes[3].childNodes[3];

document.querySelector("#main").addEventListener("click",function(dets){
  var gold=arr[dets.target.id];
  var fullSkills=document.querySelector("#full-skills");
  var clutter="";
  
  full.style.display = "block";
  left.childNodes[1].childNodes[1].innerHTML = gold.username
  left.childNodes[1].childNodes[3].innerHTML = `$${gold.fees}/hr`
  left.childNodes[3].innerHTML = gold.profession
  left.childNodes[5].innerHTML = gold.companyName
  left.childNodes[9].innerHTML = gold.description
  right.childNodes[1].src = gold.image
  gold.skills.forEach(function(elem){
    clutter+=`<h3>${elem}</h3>`;
    left.childNodes[7].innerHTML = clutter
  })
  if(gold.available===true){
    left.childNodes[11].style.opacity = 1;
  }
  else{
    left.childNodes[11].style.opacity = 0.4;

  }
  console.log(left.childNodes[11]);
})








































document.querySelector(".cross").addEventListener("click",function(){
  full.style.display = "none";
})
