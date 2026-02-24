let numeros = [4, 8, 15, 16, 23, 42];

function busquedaLineal(busqueda) {
  for (let i = 0; i < numeros.length; i++) {
    if (numeros[i] === busqueda) {
      return i;
    }
  }
}

console.log(busquedaLineal(42));

function busquedaBinaria(busqueda) {
  let izquierda = 0;
  let derecha = numeros.length - 1;

  while (izquierda <= derecha) {
    let medio = Math.floor((izquierda + derecha) / 2);
    valor_medio = numeros[medio];

    if (valor_medio === busqueda) {
      return medio;
    } else if (valor_medio < busqueda) {
      izquierda = medio + 1;
    } else {
      derecha = medio - 1;
    }
  }
  return -1;
}
console.log(busquedaBinaria(8));
