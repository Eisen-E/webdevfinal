function main() {
    let navLoc = document.getElementById('navHolder');
    navLoc.innerHTML = `
<nav id="navBar">
    <a href="./index.html" class="navItem"><img src="assets/Ascent_A_Black.png" width="35" height="35px"></a>
    <div class="dropdown">
        <button class="dropbtn">Current Series</button>
        <div class="dropdown-content">
            <a href="f1.html">F1</a>
            <a href="nascar.html">NASCAR</a>
            <a href="indy.html">INDYCAR</a>
        </div>
    </div>
    <div class="dropdown">
        <button class="dropbtn">Historical Series</button>
        <div class="dropdown-content">
            <a href="gt1.html">GT1</a>
            <a href="dtm.html">DTM</a>
        </div>
    </div>
    </nav>`;
}


main();