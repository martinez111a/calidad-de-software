document.getElementById("calcBtn").addEventListener("click", () => {
  const campos = ["m_func", "m_fiab", "m_usab", "m_seg", "m_man", "m_port"];
  let valores = [];

  campos.forEach(id => {
    let val = parseFloat(document.getElementById(id).value);
    if (isNaN(val) || val < 0) val = 0;
    if (val > 100) val = 100;
    document.getElementById(id).value = val;
    valores.push(val);
  });

  const promedio = valores.reduce((a, b) => a + b, 0) / valores.length;
  const nota = (promedio / 100 * 5).toFixed(2);

  let mensaje = "Calidad insuficiente. Requiere mejora.";
  if (nota >= 4.5) mensaje = "Excelente nivel de calidad. Cumple los estándares ISO/IEC 25010.";
  else if (nota >= 3.5) mensaje = "Buena calidad general con oportunidades de mejora.";
  else if (nota >= 2.5) mensaje = "Aceptable, pero requiere optimización técnica.";

  document.getElementById("score5").textContent = nota + " / 5";
  document.getElementById("scoreText").textContent = mensaje;
});
