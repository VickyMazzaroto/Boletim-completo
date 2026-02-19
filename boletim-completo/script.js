function situacao() {
    let n1 = parseFloat(document.getElementById('nota1').value);
    let n2 = parseFloat(document.getElementById('nota2').value);
    let n3 = parseFloat(document.getElementById('nota3').value);

    let media = (n1 + n2 + n3) / 3;

    let nulo = false;
    if (isNaN(n1) || isNaN(n2) || isNaN(n3)) {
        alert("Por favor, preencha todas as notas!");
        nulo = true;
        return;
    }

    let valido = true;
    if (isNaN(n1) || n1 < 0 || n1 > 10) {
        alert("Nota 1 inválida! Insira um valor entre 0 e 10.");
        valido = false;
        return;
    }

    if (isNaN(n2) || n2 < 0 || n2 > 10) {
        alert("Nota 2 inválida! Insira um valor entre 0 e 10.");
        valido = false;
        return;
    }

    if (isNaN(n3) || n3 < 0 || n3 > 10) {
        alert("Nota 3 inválida! Insira um valor entre 0 e 10.");
        valido = false;
        return;
    }

    
    let resultado = document.getElementById('resultado');
    if (media === 10) {
        resultado.innerHTML = "Parabéns! Média máxima: " + media.toFixed(2);
        resultado.style.color = "purple";
    } else if (media >= 9) {
        resultado.innerHTML = "Excelente com média: " + media.toFixed(2);
        resultado.style.color = "green";
    } else if(media >= 7) {
        resultado.innerHTML = "Aprovado com média: " + media.toFixed(2);
        resultado.style.color = "blue";
    } else if (media >= 5) {
        resultado.innerHTML = "Recuperação com média: " + media.toFixed(2);
        resultado.style.color = "orange";
    } else {
        resultado.innerHTML = "Reprovado com média: " + media.toFixed(2);
        resultado.style.color = "red";
    }

    let nm = document.getElementById('maior');
    if (n1 > n2 && n1 > n3) {
        nm.innerHTML = "A maior nota é: " + n1;
    } else if (n2 > n1 && n2 > n3) {
        nm.innerHTML = "A maior nota é: " + n2;
    } else{
        nm.innerHTML = "A maior nota é: " + n3;
    }
    
    let nme = document.getElementById('menor');
    if (n1 < n2 && n1 < n3) {
        nme.innerHTML = "A menor nota é: " + n1;
    } else if (n2 < n1 && n2 < n3) {
        nme.innerHTML = "A menor nota é: " + n2;
    } else{
        nme.innerHTML = "A menor nota é: " + n3;
    }

}