// $(document).ready(function() {
//     console.log("Campushub is ready");
// })

$(function () {
    console.log("Campushub is ready");

    $("#title").text("Campushub | Events");

    const getTitle = $("#title").text();
    console.log("title", getTitle)

    $("#description").html("<strong>Dicsover more events on campus</strong>")

    const inputValue = $("#name").val("Tech Conference");

    console.log("input value: ", inputValue.val())

    const linkValue = $("#eventLink").attr("href", "www.google.com");
    console.log("link value", linkValue.attr("href"));

    $(".event-image").attr("src", "https://ourcodingclub.github.io/assets/img/logos/logo_hex_cc.png")

    $("#title").css("color", "blue")

    $(".event-card").css({
        "background-color": "#f0f4ff",
        "padding": "20px",
        "border-radius": "10px",
        "margin-bottom": "15px"
    })

    $("#description").addClass("highlight");

    $("#description").removeClass("highlight");

    $("#description").toggleClass("highlight");

    $("#description").on("click", function () {
        $(this).toggleClass("highlight")
    })


    $("#event-list").append("<li>Career Day</li>")

    $("#event-list").prepend("<li>Tech Conference</li>")

    $("#event-list").before("<h2>Upcoming Events</h2>");

    $("#event-list").after("<p>More events coming soon!</p>")

    // $("#event-list").remove();
    // $("#event-list").empty();


    $("#show-button").on("click", function () {
        console.log("Button clicked");
    })

    $(".event-card").on("mouseenter", function () {
        $(this).css("background-color", "lightblue")
    })

    $(".event-card").on("mouseleave", function () {
        $(this).css("background-color", "white")
    })

    $("#details").hide();

    $("#show-details").on("click", function () {
        $("#details").slideToggle();
        $("#details").fadeIn(1000);
    })

    $("#box").animate({
        left: "200px",
        opacity: 0.8,
        width: "300px"
    }, 1000)

    // $.get(
    //     "https://jsonplaceholder.typicode.com/posts",
    //     function(data) {
    //         console.log("data", data)
    //     }
    // )

    $("#load-posts").on("click", function () {
        $.get(
            "https://jsonplaceholder.typicode.com/posts",
            function (data) {
                        console.log("button", data)

                $("#posts-container").empty();

                data.slice(0, 5).forEach(function (post) {
                    $("#posts-container").append(
                        `
                    <article class="event-card">
                        <h3>${post.title}</h3>
                        <p>${post.body}</p>

                    </article>
                    `
                    )
                })
            }
        )
    })


    $.getJSON(
        "https://jsonplaceholder.typicode.com/posts",
        function(data) {
            console.log("data", data)
        }

    )


})