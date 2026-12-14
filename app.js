const table = document.getElementById("table")
let sout, i, j;
sout = "<table border='1'>"
for (i = 1; i <=10; i++) {
    sout = sout + "<tr>"
    for (j = 1; j <= 10; j++) {
        sout = sout + "<td>" + i + "x" + j + "=" + i * j + "</td>"  
    }
    sout = sout + "</tr>"
}
sout = sout + "</table>"

table.innerHTML = sout