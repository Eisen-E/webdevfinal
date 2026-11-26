function main(){
    let articleDiv = document.getElementById("articleDiv");
    let response = fetch("./js/articles.js")
    loadJSON(articleDiv);
    articleDiv.innerHTML
}

async function loadJSON(div) {
    const response = await fetch(".\\assets\\json\\articles.json");
    const articles = await response.json();
    for(i=0;i<articles.length;i++){
        if(i>0){
            let input = 
        `<div class="article">
        <h2>${articles[i].title}</h2>
        <img src="${articles[i].imageLink}"width="750" height="500">
        <p>${articles[i].shortDesc} <a href="${articles[i].externalLink}">Read More</a></p>
        </div>`;
        div.innerHTML += input;
        }
    }
}
main()