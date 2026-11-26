function main() {
    let navLoc = document.getElementById('navHolder');
    navLoc.innerHTML = `
<nav id="navBar">
    <a href="./index.html" class="navItem"><img src="assets/Ascent_A_Black.png" width="35" height="35px"></a>
    <div class="dropdown">
        <button class="dropbtn">Current Series</button>
        <div class="dropdown-content">
            <a href="f1.html">F1</a>
            <a href="#">Link 2</a>
            <a href="#">Link 3</a>
        </div>
    </div>
    <div class="dropdown">
        <button class="dropbtn">Historical Series</button>
        <div class="dropdown-content">
            <a href="#">Link 1</a>
            <a href="#">Link 2</a>
            <a href="#">Link 3</a>
        </div>
    </div>
    </nav>`;
}


main();