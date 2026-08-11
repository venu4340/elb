function selectElements() {

    // Select by ID
    document.getElementById("title").style.color = "darkgreen";

    // Select by Class
    document.getElementsByClassName("message")[0].style.fontSize = "24px";

    // Select all paragraphs
    let para = document.getElementsByTagName("p");

    for (let i = 0; i < para.length; i++) {
        para[i].style.backgroundColor = "lightyellow";
        para[i].style.color = "blue";
    }

    alert("Styles changed successfully!");
}