var text = "'Kollokfiumi i dyte ne Ueb 1'";
text = text.slice(11, 16);
console.log("slice: ", text); // i i d
text = text.padStart(10, "*")
console.log("pad start: ", text); // *****i i d
console.log("Text: ", text.replace("*", "")); //  ****i i d


// Detyra 2
const data = [3, 1, 4, 2];
const result = data.reduce((acc, curr) => {
    if (acc % 2 === 0) {
        acc = acc / 2
    } else {
        acc = acc * 2;
    }

    return acc + curr;
}, 5)


// rasti 3: 5 *2 = 10 + 3 = 13
// rasti 1: 13 * 2 = 26 + 1 = 27
// rasti 4: 27 * 2 = 54 + 4 = 58
// rasti 2: 58 / 2 = 29 + 2 = 31

console.log("Rezultati: ", result)


// Detyra 3
var text = '`Kollokfiumi I dyte, lenda : Ueb 1,`';
text = text.slice(-11);

console.log("slice: ", text); // a : Ueb 1,`

text = text.padStart(20, "*");

console.log("padStart: ", text); // *********a : Ueb 1,`

text = text.padEnd(12, "&");

console.log("padEnd", text); // *********a : Ueb 1,`

text = text.replace('&', 'provimi');

console.log("replace: ", text); // *********a : Ueb 1,`

text.replace('*', 'ueb 1');

console.log("Text: ", text); // *********a : Ueb 1,`


// Detyra 4
const stringjet = ['Ueb I', 'Ueb II', 'Programimi i shperndare', 'Bazat e te dhenave'];

const teSortuara = [...stringjet].sort((a, b) => b.length - a.length);
console.log("sort: ", teSortuara, stringjet)

const gjatesite = teSortuara.map((el) => el.length);
console.log("gjatesite: ", gjatesite) // [23, 18, 6, 5]

const mesatarja = gjatesite.reduce((acc, curr) => {
    return acc + curr
}, 0) / gjatesite.length;

console.log("mesatarja: ", mesatarja) // 13

$(() => {
    // Detyra 5
    $('div.color:not(.black)').css("color", "red");

    // Detyra 6
    $("#lista li").on("click", function () {
        $(this).css("color", "green");
    })

    // Detyra 7
    $(".btn1").on("click", function () {
        $(".p").hide();
    })

    $(".btn1").on("dblclick", function () {
        $(".p").show();
    })

    $("#btn").on("click", function () {
        $(".p").toggle();
    })
})


// Detyra 10

const checkBtn = document.getElementById("checkBtn");

checkBtn.addEventListener("click", () => {
    const userInput = document.getElementById("userInput");
    const value = userInput.value.trim();
    console.log("value", value)

    if (value !== "" && Number(value) % 5 === 0) {
        alert("Vlera eshte e plotepjestueshme me 5");
    } else if (value === "b" || value === "c") {
        alert("Vlera eshte karakteri b ose c ")
    }

})

