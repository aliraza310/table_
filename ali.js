let num = parseInt(prompt("Enter a number: "));
    document.write(`<h2>Multiplication Table of ${num}</h2>`);

    for (let i = 1; i <= 10; i++) {
        document.write(num + "x" + i + "=" + (num * i) + "<br/>");
    }